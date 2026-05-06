// Import 'dotenv/config' to load environment variables from a .env file into process.env
import 'dotenv/config';

// Import the configured Express application instance from the app.ts file
import app from './app';

// Define the port number on which the server will listen for incoming requests
const PORT = 3000;

// Start the Express server and listen on the specified PORT
app.listen(PORT, () => {
  // Log a message to the console once the server is successfully running
  console.log(`Server running on http://localhost:${PORT}`);
});