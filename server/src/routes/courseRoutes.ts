
import { Router } from 'express';

import {
  getCourses,
  getCourseById,
  getCourseLessons,
} from '../controllers/courseController.js';

const router = Router();

// Consultar el catálogo de cursos
router.get('/', getCourses);

// Consultar las lecciones de un curso
router.get('/:courseId/lessons', getCourseLessons);

// Consultar los detalles de un curso
router.get('/:courseId', getCourseById);

export default router;
