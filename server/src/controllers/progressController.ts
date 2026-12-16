
import type { RequestHandler } from 'express';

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
