"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// Import the express framework for building the web server
const express_1 = __importDefault(require("express"));
// Import the router for user-related endpoints
const userRoutes_1 = __importDefault(require("./routes/userRoutes"));
// Import custom middleware for logging incoming requests
const loggerMiddleware_1 = require("./middleware/loggerMiddleware");
// Import custom middleware for handling errors and 404 (not found) responses
const errorMiddleware_1 = require("./middleware/errorMiddleware");
const authRoutes_1 = __importDefault(require("./routes/authRoutes"));
// Initialize the Express application
const app = (0, express_1.default)();
// 1. Built-in middleware to parse incoming JSON request bodies
app.use(express_1.default.json());
// 2. Custom middleware for logging every request received by the server
app.use(loggerMiddleware_1.requestLogger);
// 3. Mount the user routes on the '/users' path
app.use('/users', userRoutes_1.default);
app.use('/auth', authRoutes_1.default);
// 4. Handle 404 - Not Found. This middleware executes if no route matches the request.
// It must be placed after all defined routes.
app.use(errorMiddleware_1.notFoundHandler);
// 5. Centralized Error Handler. This middleware catches all errors passed to next(error).
// It must be the last middleware in the stack and take 4 arguments (err, req, res, next).
app.use(errorMiddleware_1.errorHandler);
// Export the app instance for use in index.ts
exports.default = app;
