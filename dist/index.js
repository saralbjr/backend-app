"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// Import 'dotenv/config' to load environment variables from a .env file into process.env
require("dotenv/config");
// Import the configured Express application instance from the app.ts file
const app_1 = __importDefault(require("./app"));
// Define the port number on which the server will listen for incoming requests
const PORT = 3000;
// Start the Express server and listen on the specified PORT
app_1.default.listen(PORT, () => {
    // Log a message to the console once the server is successfully running
    console.log(`Server running on http://localhost:${PORT}`);
});
