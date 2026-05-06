"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppError = void 0;
// Define a custom error class that extends the built-in Error class
// This allows us to add custom properties like 'statusCode' for HTTP responses
class AppError extends Error {
    // The constructor initializes the error with a message and an HTTP status code
    constructor(message, // Human-readable error message
    statusCode // HTTP status code (e.g., 404, 400, 500)
    ) {
        // Call the parent Error constructor with the provided message
        super(message);
        this.message = message;
        this.statusCode = statusCode;
    }
}
exports.AppError = AppError;
