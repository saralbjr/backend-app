// Import necessary types from express and the custom AppError and Prisma types
import { Request, Response, NextFunction } from 'express';
import { AppError } from '../types/AppError';
import { Prisma } from '@prisma/client';

// The errorHandler is a centralized middleware for processing all errors in the application
export const errorHandler = (
  error: Error,       // The error object thrown or passed to next()
  req: Request,       // The incoming HTTP request
  res: Response,      // The outgoing HTTP response
  next: NextFunction  // The next function in the middleware chain
): void => {
  // If the error is an instance of our custom AppError, use its defined status code and message
  if (error instanceof AppError) {
    res.status(error.statusCode).json({ message: error.message });
    return;
  }

  // Handle specific errors thrown by Prisma (the database ORM)
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    // P2002 is the error code for a Unique Constraint Violation (e.g., duplicate email)
    if (error.code === 'P2002') {
      res.status(409).json({ message: 'Resource already exists (unique constraint violation)' });
      return;
    }
  }

  // Handle malformed JSON requests (thrown by express.json() / body-parser)
  if (error instanceof SyntaxError && 'status' in error && error.status === 400 && 'body' in error) {
    res.status(400).json({ message: 'Malformed JSON payload' });
    return;
  }

  // For all other unexpected errors, log the stack trace for debugging
  console.error(`[ERROR] ${error.stack || error}`);
  // Send a generic 500 Internal Server Error response to the client
  res.status(500).json({ message: 'Internal Server Error' });
};

// The notFoundHandler handles requests to endpoints that are not defined in the application
export const notFoundHandler = (
  req: Request, // The incoming HTTP request
  res: Response // The outgoing HTTP response
): void => {
  // Send a 404 Not Found response with a helpful message indicating the missing route
  res.status(404).json({
    message: `Route ${req.method} ${req.url} not found`,
  });
};