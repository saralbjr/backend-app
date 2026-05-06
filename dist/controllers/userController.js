"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.createUser = exports.getUserById = exports.getAllUsers = void 0;
const userService = __importStar(require("../services/userService"));
// Controller to handle the request for getting all users
const getAllUsers = async (req, res, next) => {
    try {
        // Call the service to fetch all users from the database
        const users = await userService.getAllUsers();
        // Respond with a 200 OK status and the list of users in JSON format
        res.status(200).json(users);
    }
    catch (error) {
        // If an error occurs, pass it to the centralized error handler middleware
        next(error);
    }
};
exports.getAllUsers = getAllUsers;
// Controller to handle the request for getting a single user by ID
const getUserById = async (req, res, next) => {
    try {
        // Extract the 'id' parameter from the request URL
        const idParam = req.params.id;
        // Parse the ID string into an integer. Handle potential array types from req.params.
        const id = parseInt(Array.isArray(idParam) ? idParam[0] : idParam);
        // If the parsed ID is not a valid number, return a 400 Bad Request
        if (isNaN(id)) {
            res.status(400).json({ message: 'Invalid ID' });
            return;
        }
        // Call the service to fetch the user by their ID
        const user = await userService.getUserById(id);
        // Respond with the user data and a 200 OK status
        res.status(200).json(user);
    }
    catch (error) {
        // Pass any errors (like 404 from service) to the centralized error handler
        next(error);
    }
};
exports.getUserById = getUserById;
// Controller to handle the request for creating a new user
const createUser = async (req, res, next) => {
    // Extract name, email and password from the request body
    const { name, email, password } = req.body;
    // Basic validation: ensure all fields are provided
    if (!name || !email || !password) {
        res.status(400).json({ message: 'Name, email and password required' });
        return;
    }
    try {
        // Call the service to create the user record
        const user = await userService.createUser({ name, email, password });
        // Respond with the newly created user and a 201 Created status
        res.status(201).json(user);
    }
    catch (error) {
        // Handle errors (e.g., duplicate email) via next(error)
        next(error);
    }
};
exports.createUser = createUser;
// Controller to handle the request for deleting a user by ID
const deleteUser = async (req, res, next) => {
    try {
        // Extract and parse the user ID from the URL parameters
        const idParam = req.params.id;
        const id = parseInt(Array.isArray(idParam) ? idParam[0] : idParam);
        // Validate that the ID is a number
        if (isNaN(id)) {
            res.status(400).json({ message: 'Invalid ID' });
            return;
        }
        // Call the service to delete the user
        await userService.deleteUser(id);
        // Respond with a 204 No Content status indicating successful deletion
        res.status(204).send();
    }
    catch (error) {
        // Handle errors (e.g., user not found) via next(error)
        next(error);
    }
};
exports.deleteUser = deleteUser;
