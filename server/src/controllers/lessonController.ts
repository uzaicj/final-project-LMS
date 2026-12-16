
import type { RequestHandler } from 'express';
import mongoose from 'mongoose';

import Lesson from '../models/Lesson.js';

// Consultar una lección con su contenido y ejercicios
export const getLessonById: RequestHandler = async (req, res, next) => {
  try {
    const { lessonId } = req.params;

    if (!mongoose.isValidObjectId(lessonId)) {
      return res.status(400).json({
        message: 'El identificador de la lección no es válido.',
      });
    }

    const lesson = await Lesson.findById(lessonId)
      .select('-exercises.correctAnswer -__v');

    if (!lesson) {
      return res.status(404).json({
        message: 'No se encontró la lección solicitada.',
      });
    }

    res.status(200).json({ lesson });
  } catch (error) {
    next(error);
  }
};
