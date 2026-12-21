
import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';

import connectDatabase from './config/database.js';

import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import progressRoutes from './routes/progressRoutes.js';
import courseRoutes from './routes/courseRoutes.js';
import lessonRoutes from './routes/lessonRoutes.js';

import notFound from './middlewares/notFound.js';
import { errorHandler } from './middlewares/errorHandler.js';

dotenv.config();

const app = express();

app.set('trust proxy', 1);

const allowedOrigins = [
  process.env.CLIENT_URL,
  ...(process.env.NODE_ENV === 'production'
    ? []
    : ['http://localhost:5173']),
].filter((origin): origin is string => Boolean(origin));

app.use(
  cors({
    origin: allowedOrigins,
  }),
);

app.use(express.json());

// Reutilizar la conexión a MongoDB entre solicitudes.
let databaseConnection: Promise<void> | null = null;

async function ensureDatabaseConnection(): Promise<void> {
  if (mongoose.connection.readyState === 1) {
    return;
  }

  if (!databaseConnection) {
    databaseConnection = connectDatabase().catch((error: unknown) => {
      databaseConnection = null;
      throw error;
    });
  }

  await databaseConnection;
}

// Conectar a MongoDB antes de atender las solicitudes.
app.use(async (_req, _res, next) => {
  try {
    await ensureDatabaseConnection();
    next();
  } catch (error) {
    next(error);
  }
});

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
