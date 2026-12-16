import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';

import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import progressRoutes from './routes/progressRoutes.js';

import notFound from './middlewares/notFound.js';
import { errorHandler } from './middlewares/errorHandler.js';

dotenv.config();

const app = express();

// Configuración de CORS
app.use(
  cors({
    origin: process.env.CLIENT_URL,
  }),
);

// Permitir recibir JSON
app.use(express.json());

// Rutas de autenticación
app.use(authRoutes);

// Rutas protegidas
app.use('/users', userRoutes);
app.use('/progress', progressRoutes);

// Manejo de rutas inexistentes
app.use(notFound);

// Manejo centralizado de errores
app.use(errorHandler);

export default app;
