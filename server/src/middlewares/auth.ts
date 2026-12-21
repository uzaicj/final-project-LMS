
import type { RequestHandler } from 'express';
import jwt from 'jsonwebtoken';

import JWT_SECRET from '../config/jwt.js';

export const auth: RequestHandler = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(
      Object.assign(new Error('Token missing or invalid.'), {
        statusCode: 401,
      }),
    );
  }

  const token = authHeader.split(' ')[1];

  if (!token) {
    return next(
      Object.assign(new Error('Token missing or invalid.'), {
        statusCode: 401,
      }),
    );
  }

  try {
    const payload = jwt.verify(token, JWT_SECRET);

    if (typeof payload === 'string' || typeof payload._id !== 'string') {
      return next(
        Object.assign(new Error('Token missing or invalid.'), {
          statusCode: 401,
        }),
      );
    }

    req.user = {
      _id: payload._id,
    };

    next();
  } catch {
    next(
      Object.assign(new Error('Token missing or invalid.'), {
        statusCode: 401,
      }),
    );
  }
};
