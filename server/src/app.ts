
import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';

import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import progressRoutes from './routes/progressRoutes.js';
import courseRoutes from './routes/courseRoutes.js';
import lessonRoutes from './routes/lessonRoutes.js';

import notFound from './middlewares/notFound.js';
import { errorHandler } from './middlewares/errorHandler.js';

dotenv.config();

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL,
  }),
);

app.use(express.json());

// Estado del servidor
app.get('/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    message: 'El servidor está funcionando correctamente.',
  });
});

// Rutas de autenticación
app.use(authRoutes);

// Rutas públicas de cursos
app.use('/courses', courseRoutes);

// Rutas protegidas
app.use('/lessons', lessonRoutes);
app.use('/users', userRoutes);
app.use('/progress', progressRoutes);

// Manejo de rutas inexistentes
app.use(notFound);

// Manejo centralizado de errores
app.use(errorHandler);

export default app;
