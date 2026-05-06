// Define a custom error class that extends the built-in Error class
// This allows us to add custom properties like 'statusCode' for HTTP responses
export class AppError extends Error {
  // The constructor initializes the error with a message and an HTTP status code
  constructor(
    public message: string,    // Human-readable error message
    public statusCode: number  // HTTP status code (e.g., 404, 400, 500)
  ) {
    // Call the parent Error constructor with the provided message
    super(message);
  }
}