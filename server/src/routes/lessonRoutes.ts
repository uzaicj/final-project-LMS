import { Router } from 'express';
import { getLessonById } from '../controllers/lessonController.js';
import { auth } from '../middlewares/auth.js';

const lessonRoutes = Router();

lessonRoutes.get('/:lessonId', auth, getLessonById);

export default lessonRoutes;
