
import { rateLimit } from 'express-rate-limit';

export const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_req, _res, next) => {
    next(
      Object.assign(
        new Error(
          'Demasiados intentos de inicio de sesión. Inténtalo nuevamente después de 15 minutos.',
        ),
        { statusCode: 429 },
      ),
    );
  },
});

export const registerLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_req, _res, next) => {
    next(
      Object.assign(
        new Error(
          'Demasiados intentos de registro. Inténtalo nuevamente después de una hora.',
        ),
        { statusCode: 429 },
      ),
    );
  },
});
