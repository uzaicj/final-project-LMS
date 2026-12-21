
import type { RequestHandler } from 'express';

import User from '../models/User.js';

export const getCurrentUser: RequestHandler = async (req, res, next) => {
  try {
    const userId = req.user?._id;

    if (!userId) {
      return res.status(401).json({
        message: 'No autorizado.',
      });
    }

    const user = await User.findById(userId).select('_id name email');

    if (!user) {
      return res.status(404).json({
        message: 'Usuario no encontrado.',
      });
    }

    res.status(200).json({
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    next(error);
  }
};
