import { Router } from 'express';

import { getCurrentUser } from '../controllers/userController.js';
import { auth } from '../middlewares/auth.js';

const userRoutes = Router();

userRoutes.get('/me', auth, getCurrentUser);

export default userRoutes;
