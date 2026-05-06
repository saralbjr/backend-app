// src/routes/auth.routes.ts
import { Router } from 'express';
import * as authController from '../controllers/authController';
import { protect } from '../middleware/authMiddleware';
import { rateLimit } from '../middleware/rateLimit';

// Initialize an Express router to group all auth-related endpoints
const router = Router();

const loginLimiter = rateLimit({ windowMs: 60, max: 5 });

// POST /api/auth/register
// Endpoint for creating a new user account.
// It maps directly to the register function in the authController.
router.post('/register', rateLimit({ windowMs: 60, max: 3 }), authController.register);

// POST /api/auth/login
// Endpoint for verifying user credentials and generating a JWT.
router.post('/login', loginLimiter, authController.login);

// GET /api/auth/me
// A protected endpoint that returns the profile of the currently logged-in user.
// The 'protect' middleware runs first: if the JWT is valid, it proceeds to 'getMe'.
// If the JWT is invalid or missing, 'protect' blocks the request and returns a 401 error.
router.get('/me', protect, authController.getMe);

export default router;