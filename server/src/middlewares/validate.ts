
import { RequestHandler } from 'express';
import { z } from 'zod';

function validate(schema: z.ZodType): RequestHandler {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        message: 'Los datos enviados no son válidos.',
      });
    }

    req.body = result.data;

    next();
  };
}

export default validate;
