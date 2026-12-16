
import type { RequestHandler } from 'express';
import mongoose from 'mongoose';

import Course from '../models/Course.js';
import Lesson from '../models/Lesson.js';

// Consultar todos los cursos
export const getCourses: RequestHandler = async (_req, res, next) => {
  try {
    const courses = await Course.find()
      .select('-__v')
      .sort({ level: 1, title: 1 });

    res.status(200).json({ courses });
  } catch (error) {
    next(error);
  }
};

// Consultar los detalles de un curso
export const getCourseById: RequestHandler = async (req, res, next) => {
  try {
    const { courseId } = req.params;

    if (!mongoose.isValidObjectId(courseId)) {
      return res.status(400).json({
        message: 'El identificador del curso no es válido.',
      });
    }

    const course = await Course.findById(courseId)
      .select('-__v')
      .populate({
        path: 'lessons',
        model: Lesson,
        select: 'title description order',
        options: { sort: { order: 1 } },
      });

    if (!course) {
      return res.status(404).json({
        message: 'No se encontró el curso solicitado.',
      });
    }

    res.status(200).json({ course });
  } catch (error) {
    next(error);
  }
};

// Consultar las lecciones de un curso
export const getCourseLessons: RequestHandler = async (req, res, next) => {
  try {
    const { courseId } = req.params;

    if (!mongoose.isValidObjectId(courseId)) {
      return res.status(400).json({
        message: 'El identificador del curso no es válido.',
      });
    }

    const course = await Course.findById(courseId)
      .select('lessons')
      .populate({
        path: 'lessons',
        model: Lesson,
        select: 'title description order',
        options: { sort: { order: 1 } },
      });

    if (!course) {
      return res.status(404).json({
        message: 'No se encontró el curso solicitado.',
      });
    }

    res.status(200).json({ lessons: course.lessons });
  } catch (error) {
    next(error);
  }
};
