
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'node:path';
import { readFile } from 'node:fs/promises';

import Course from '../models/Course.js';
import Lesson from '../models/Lesson.js';

dotenv.config();

interface CourseData {
  courseKey: string;
  title: string;
  description: string;
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  objectives: string[];
  imageUrl: string;
}

interface LessonData {
  courseKey: string;
  title: string;
  description: string;
  order: number;
  content: {
    type: 'text' | 'vocabulary' | 'example';
    content: string;
  }[];
  exercises: {
    question: string;
    options: string[];
    correctAnswer: number;
    order: number;
  }[];
}

const dataDirectory = path.resolve(process.cwd(), 'src/data');

async function readJson<T>(fileName: string): Promise<T> {
  const filePath = path.join(dataDirectory, fileName);
  const fileContent = await readFile(filePath, 'utf-8');

  return JSON.parse(fileContent) as T;
}

async function seedDatabase(): Promise<void> {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    throw new Error('MONGODB_URI no está configurada.');
  }

  await mongoose.connect(mongoUri);
  console.log('Conectado a MongoDB.');

  try {
    const coursesData = await readJson<CourseData[]>('courses.json');
    const lessonsData = await readJson<LessonData[]>('lessons.json');

    if (!coursesData.length || !lessonsData.length) {
      throw new Error('Los archivos JSON no contienen datos.');
    }

    // Comprobar que las claves de los cursos sean únicas.
    const courseKeys = new Set(
      coursesData.map((course) => course.courseKey),
    );

    if (courseKeys.size !== coursesData.length) {
      throw new Error('Hay courseKey duplicados en courses.json.');
    }

    // Comprobar que todas las lecciones tengan un curso existente.
    const invalidLessons = lessonsData.filter(
      (lesson) => !courseKeys.has(lesson.courseKey),
    );

    if (invalidLessons.length) {
      throw new Error(
        'Hay lecciones que hacen referencia a un curso inexistente.',
      );
    }

    // Evitar duplicar o borrar datos existentes.
    const existingCourses = await Course.countDocuments();
    const existingLessons = await Lesson.countDocuments();

    if (existingCourses > 0 || existingLessons > 0) {
      throw new Error(
        'La base de datos ya contiene cursos o lecciones. ' +
        'No se realizó ninguna modificación.',
      );
    }

    const courseIds = new Map<string, mongoose.Types.ObjectId>();
    const insertedCourseIds: mongoose.Types.ObjectId[] = [];

    try {
      // Insertar los cursos.
      for (const courseData of coursesData) {
        const { courseKey, ...courseFields } = courseData;
        const course = await Course.create(courseFields);

        courseIds.set(courseKey, course._id);
        insertedCourseIds.push(course._id);
      }

      // Insertar las lecciones con el ObjectId de su curso.
      const lessonsToInsert = lessonsData.map(
        ({ courseKey, ...lessonFields }) => {
          const courseId = courseIds.get(courseKey);

          if (!courseId) {
            throw new Error(`No se encontró el curso: ${courseKey}`);
          }

          return {
            ...lessonFields,
            course: courseId,
          };
        },
      );

      const lessons = await Lesson.insertMany(lessonsToInsert);

      // Actualizar cada curso con las referencias de sus lecciones.
      for (const [courseKey, courseId] of courseIds) {
        const lessonIds = lessons
          .filter((lesson) => lesson.course.equals(courseId))
          .map((lesson) => lesson._id);

        await Course.updateOne(
          { _id: courseId },
          { $set: { lessons: lessonIds } },
        );

        console.log(
          `${courseKey}: ${lessonIds.length} lecciones relacionadas.`,
        );
      }

      console.log('Importación completada correctamente.');
      console.log(`Cursos insertados: ${coursesData.length}`);
      console.log(`Lecciones insertadas: ${lessonsData.length}`);
      console.log(
        `Ejercicios insertados: ${lessonsData.reduce(
          (total, lesson) => total + lesson.exercises.length,
          0,
        )}`,
      );
    } catch (error) {
      // Revertir los datos creados por este proceso si ocurre un error.
      if (insertedCourseIds.length) {
        await Lesson.deleteMany({
          course: { $in: insertedCourseIds },
        });

        await Course.deleteMany({
          _id: { $in: insertedCourseIds },
        });
      }

      throw error;
    }
  } finally {
    await mongoose.disconnect();
    console.log('Conexión con MongoDB cerrada.');
  }
}

seedDatabase().catch((error: unknown) => {
  console.error('Error al importar los datos:', error);
  process.exitCode = 1;
});
