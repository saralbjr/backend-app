"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requestLogger = void 0;
// Middleware to log details of every incoming HTTP request
const requestLogger = (req, // The incoming HTTP request object
res, // The outgoing HTTP response object
next // Function to call the next middleware in the stack
) => {
    // Capture the current time (in milliseconds) when the request starts
    const start = Date.now();
    // The 'finish' event is emitted when the response has been sent to the client
    // We use this to calculate the total time taken to process the request
    res.on('finish', () => {
        // Calculate the duration of the request processing
        const duration = Date.now() - start;
        // Log the request details: timestamp, HTTP method, URL, response status code, and duration
        console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} → ${res.statusCode} (${duration}ms)`);
    });
    // Call next() to pass control to the next middleware or route handler
    next();
};
exports.requestLogger = requestLogger;
