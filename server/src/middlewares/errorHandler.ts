
import type { Request, Response, NextFunction } from 'express';

type AppError = Error & {
  statusCode?: number;
  code?: number;
};

export const errorHandler = (
  err: AppError,
  _req: Request,
  res: Response,
  next: NextFunction,
): void => {
  void next;

  // Registrar el error para depuración interna.
  console.error(err);

  let { statusCode = 500 } = err;
  let message = err.message;

  // Errores de validación y referencias incorrectas de Mongoose.
  if (err.name === 'ValidationError' || err.name === 'CastError') {
    statusCode = 400;
    message = 'Los datos enviados no son válidos.';
  }

  // Correo duplicado en MongoDB.
  if (err.name === 'MongoServerError' && err.code === 11000) {
    statusCode = 409;
    message = 'Este correo electrónico ya está registrado. Intenta iniciar sesión.';
  }

  // Ocultar detalles internos de errores del servidor.
  if (statusCode >= 500) {
    message = 'Ocurrió un error interno en el servidor.';
  }

  res.status(statusCode).json({ message });
};
