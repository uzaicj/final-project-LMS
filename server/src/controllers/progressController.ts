
import type { RequestHandler } from 'express';

import Lesson from '../models/Lesson.js';
import Progress from '../models/Progress.js';

// Consultar el progreso del estudiante autenticado
export const getProgress: RequestHandler = async (req, res, next) => {
  try {
    const userId = req.user?._id;

    if (!userId) {
      return res.status(401).json({
        message: 'No autorizado.',
      });
    }

    const progress = await Progress.findOne({ user: userId });

    if (!progress) {
      return res.status(404).json({
        message: 'No se encontró el progreso del estudiante.',
      });
    }

    res.status(200).json({ progress });
  } catch (error) {
    next(error);
  }
};

// Crear el registro de progreso del estudiante autenticado
export const createProgress: RequestHandler = async (req, res, next) => {
  try {
    const userId = req.user?._id;

    if (!userId) {
      return res.status(401).json({
        message: 'No autorizado.',
      });
    }

    const existingProgress = await Progress.findOne({ user: userId });

    if (existingProgress) {
      return res.status(409).json({
        message: 'El progreso del estudiante ya existe.',
      });
    }

    const progress = await Progress.create({
      user: userId,
      completedLessons: [],
      exerciseAttempts: [],
    });

    res.status(201).json({ progress });
  } catch (error) {
    next(error);
  }
};

// Evaluar los ejercicios y guardar el intento
export const submitAttempt: RequestHandler = async (req, res, next) => {
  try {
    const userId = req.user?._id;

    if (!userId) {
      return res.status(401).json({
        message: 'No autorizado.',
      });
    }

    const { lessonId, answers } = req.body;

    const lesson = await Lesson.findById(lessonId);

    if (!lesson) {
      return res.status(404).json({
        message: 'No se encontró la lección solicitada.',
      });
    }

    const exercises = lesson.exercises;

    // Comprobar que se respondieron todos los ejercicios
    if (answers.length !== exercises.length) {
      return res.status(400).json({
        message: 'Debes responder todos los ejercicios de la lección.',
      });
    }

    // Comprobar que no existan respuestas duplicadas
    const answerOrders = answers.map(
      (answer: { order: number }) => answer.order,
    );

    if (new Set(answerOrders).size !== answers.length) {
      return res.status(400).json({
        message: 'No puedes enviar respuestas duplicadas.',
      });
    }

    let correctCount = 0;

    for (const exercise of exercises) {
      const answer = answers.find(
        (item: { order: number }) => item.order === exercise.order,
      );

      if (!answer) {
        return res.status(400).json({
          message: 'Las respuestas enviadas no corresponden a la lección.',
        });
      }

      if (
        answer.selectedAnswer < 0 ||
        answer.selectedAnswer >= exercise.options.length
      ) {
        return res.status(400).json({
          message: 'Una de las opciones seleccionadas no es válida.',
        });
      }

      if (answer.selectedAnswer === exercise.correctAnswer) {
        correctCount += 1;
      }
    }

    const totalQuestions = exercises.length;
    const score = Math.round((correctCount / totalQuestions) * 100);

    // Guardar el resultado asociado al estudiante autenticado
    const progress = await Progress.findOneAndUpdate(
      { user: userId },
      {
        $setOnInsert: {
          user: userId,
        },
        $push: {
          exerciseAttempts: {
            lesson: lesson._id,
            score,
            attemptedAt: new Date(),
          },
        },
        $addToSet: {
          completedLessons: lesson._id,
        },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
      },
    );

    res.status(200).json({
      message: 'Ejercicio evaluado y progreso guardado correctamente.',
      result: {
        score,
        correctCount,
        totalQuestions,
      },
      progress,
    });
  } catch (error) {
    next(error);
  }
};

// Eliminar el progreso del estudiante autenticado
export const deleteProgress: RequestHandler = async (req, res, next) => {
  try {
    const userId = req.user?._id;

    if (!userId) {
      return res.status(401).json({
        message: 'No autorizado.',
      });
    }

    const progress = await Progress.findOneAndDelete({ user: userId });

    if (!progress) {
      return res.status(404).json({
        message: 'No se encontró el progreso del estudiante.',
      });
    }

    res.status(200).json({
      message: 'El progreso se eliminó correctamente.',
    });
  } catch (error) {
    next(error);
  }
};
