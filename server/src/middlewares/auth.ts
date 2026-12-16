
import type { RequestHandler } from 'express';
import jwt from 'jsonwebtoken';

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

  const JWT_SECRET = process.env.JWT_SECRET;

  if (!JWT_SECRET) {
    return next(new Error('JWT_SECRET is not defined.'));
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
