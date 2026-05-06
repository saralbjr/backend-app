// src/middleware/auth.middleware.ts
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AuthJwtPayload } from '../types/authTypes';

// Extend Express Request type to include a 'user' property.
// This allows us to access req.user in our controllers after this middleware successfully runs.
declare global {
    namespace Express {
        interface Request {
            user?: AuthJwtPayload;
        }
    }
}

/**
 * Authentication Middleware ('protect')
 * 
 * This middleware sits between the route and the controller. Its job is to verify that
 * the incoming request contains a valid JSON Web Token (JWT). If the token is valid,
 * the user is granted access to the route. If not, the request is rejected with a 401 error.
 */
export const protect = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    // 1. Check if the 'Authorization' header exists and follows the 'Bearer <token>' format
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        res.status(401).json({ message: 'No token provided' });
        return;
    }

    // 2. Extract just the token string (remove the "Bearer " prefix)
    const token = authHeader.split(' ')[1];

    try {
        // 3. Verify the token's cryptographic signature using our secret key.
        // If the token is invalid or expired, jwt.verify will throw an error,
        // jumping immediately to the catch block.
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET as string
        ) as AuthJwtPayload;

        // 4. Attach the decoded payload (e.g., userId and email) to the request object.
        // This makes the user's data accessible to any controller that runs after this middleware.
        req.user = decoded; 
        
        // 5. Pass control to the next middleware or the route's controller
        next();
    } catch (error) {
        // 6. If verify() fails, return a 401 Unauthorized status
        res.status(401).json({ message: 'Invalid or expired token' });
    }
};