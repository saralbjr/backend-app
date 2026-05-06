// src/controllers/auth.controller.ts
import { Request, Response, NextFunction } from 'express';
import * as authService from '../services/authService';

/**
 * Controller for handling User Registration requests.
 * Extracts user details from the request body, validates them, and passes them to the authService.
 */
export const register = async (
    req: Request, res: Response, next: NextFunction
): Promise<void> => {
    // 1. Extract data from the incoming request body
    const { name, email, password } = req.body;

    // 2. Perform basic validation to ensure all required fields are present
    if (!name || !email || !password) {
        res.status(400).json({ message: 'All fields required' });
        return;
    }

    try {
        // 3. Call the business logic layer (authService) to create the user and generate a token
        const result = await authService.register({ name, email, password });
        // 4. Return a 201 (Created) status code along with the user data and token
        res.status(201).json(result);
    } catch (error) {
        // 5. If any error occurs (e.g., email already exists), pass it to the global error handler
        next(error);
    }
};

/**
 * Controller for handling User Login requests.
 * Verifies credentials and returns a JWT if successful.
 */
export const login = async (
    req: Request, res: Response, next: NextFunction
): Promise<void> => {
    // 1. Extract login credentials
    const { email, password } = req.body;

    // 2. Basic validation
    if (!email || !password) {
        res.status(400).json({ message: 'Email and password required' });
        return;
    }

    try {
        // 3. Call the business logic layer to verify the password and generate a token
        const result = await authService.login({ email, password });
        // 4. Return a 200 (OK) status code with the user data and token
        res.status(200).json(result);
    } catch (error) {
        // 5. Pass errors (like Invalid Credentials) to the global error handler
        next(error);
    }
};

/**
 * Controller for fetching the currently authenticated user's profile.
 * This route is intended to be protected by the 'protect' middleware.
 */
export const getMe = async (
    req: Request, res: Response, next: NextFunction
): Promise<void> => {
    try {
        // The 'protect' middleware has already verified the JWT and attached the decoded payload to req.user.
        // We simply return that data to the client.
        res.status(200).json({ user: req.user });
    } catch (error) {
        next(error);
    }
};