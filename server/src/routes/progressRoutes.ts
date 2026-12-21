
import { Router } from 'express';

import {
  getProgress,
  createProgress,
  submitAttempt,
  deleteProgress,
} from '../controllers/progressController.js';

import { auth } from '../middlewares/auth.js';
import validate from '../middlewares/validate.js';
import submitAttemptSchema from '../validators/progressValidator.js';

const progressRoutes = Router();

progressRoutes.get('/', auth, getProgress);

progressRoutes.post('/', auth, createProgress);

progressRoutes.post(
  '/attempts',
  auth,
  validate(submitAttemptSchema),
  submitAttempt,
);

progressRoutes.delete('/', auth, deleteProgress);

export default progressRoutes;
