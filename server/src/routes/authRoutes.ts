
import { Router } from 'express';

import { signup, signin } from '../controllers/authController.js';
import validate from '../middlewares/validate.js';
import {
  loginLimiter,
  registerLimiter,
} from '../middlewares/rateLimiter.js';
import { signupSchema, signinSchema } from '../validators/auth.js';

const authRoutes = Router();

authRoutes.post(
  '/signup',
  registerLimiter,
  validate(signupSchema),
  signup,
);

authRoutes.post(
  '/signin',
  loginLimiter,
  validate(signinSchema),
  signin,
);

export default authRoutes;
