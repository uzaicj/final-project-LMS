
import type { RequestHandler } from 'express';

const notFound: RequestHandler = (_req, _res, next) => {
  next(
    Object.assign(new Error('La ruta solicitada no existe.'), {
      statusCode: 404,
    }),
  );
};

export default notFound;
