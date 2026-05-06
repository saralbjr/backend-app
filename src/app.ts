// Import the express framework for building the web server
import express from 'express';

// Import the router for user-related endpoints
import userRouter from './routes/userRoutes';

// Import custom middleware for logging incoming requests
import { requestLogger } from './middleware/loggerMiddleware';

// Import custom middleware for handling errors and 404 (not found) responses
import { errorHandler, notFoundHandler } from './middleware/errorMiddleware';

import authRouter from './routes/authRoutes';

// Initialize the Express application
const app = express();

// 1. Built-in middleware to parse incoming JSON request bodies
app.use(express.json());

// 2. Custom middleware for logging every request received by the server
app.use(requestLogger);

// 3. Mount the routes under the '/api' prefix
app.use('/api/users', userRouter);
app.use('/api/auth', authRouter);


// 4. Handle 404 - Not Found. This middleware executes if no route matches the request.
// It must be placed after all defined routes.
app.use(notFoundHandler);

// 5. Centralized Error Handler. This middleware catches all errors passed to next(error).
// It must be the last middleware in the stack and take 4 arguments (err, req, res, next).
app.use(errorHandler);

// Export the app instance for use in index.ts
export default app;