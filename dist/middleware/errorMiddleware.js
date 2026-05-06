"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notFoundHandler = exports.errorHandler = void 0;
const AppError_1 = require("../types/AppError");
const client_1 = require("@prisma/client");
// The errorHandler is a centralized middleware for processing all errors in the application
const errorHandler = (error, // The error object thrown or passed to next()
req, // The incoming HTTP request
res, // The outgoing HTTP response
next // The next function in the middleware chain
) => {
    // If the error is an instance of our custom AppError, use its defined status code and message
    if (error instanceof AppError_1.AppError) {
        res.status(error.statusCode).json({ message: error.message });
        return;
    }
    // Handle specific errors thrown by Prisma (the database ORM)
    if (error instanceof client_1.Prisma.PrismaClientKnownRequestError) {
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
exports.errorHandler = errorHandler;
// The notFoundHandler handles requests to endpoints that are not defined in the application
const notFoundHandler = (req, // The incoming HTTP request
res // The outgoing HTTP response
) => {
    // Send a 404 Not Found response with a helpful message indicating the missing route
    res.status(404).json({
        message: `Route ${req.method} ${req.url} not found`,
    });
};
exports.notFoundHandler = notFoundHandler;
