import { Router } from 'express';

import {
  getProgress,
  createProgress,
  deleteProgress,
} from '../controllers/progressController.js';

import { auth } from '../middlewares/auth.js';

const progressRoutes = Router();

progressRoutes.get('/', auth, getProgress);
progressRoutes.post('/', auth, createProgress);
progressRoutes.delete('/', auth, deleteProgress);

export default progressRoutes;
