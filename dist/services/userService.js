"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.createUser = exports.getUserById = exports.getAllUsers = void 0;
// Import the prisma client instance to interact with the database
const prisma_1 = require("../lib/prisma");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const AppError_1 = require("../types/AppError");
// Fetch all users from the database
const getAllUsers = async () => {
    // Uses prisma to find and return all records in the 'user' table
    return await prisma_1.prisma.user.findMany();
};
exports.getAllUsers = getAllUsers;
// Fetch a single user by their unique ID
const getUserById = async (id) => {
    // Query the database for a user matching the provided ID
    const user = await prisma_1.prisma.user.findUnique({
        where: { id },
    });
    // If no user is found, throw a custom 404 error
    if (!user)
        throw new AppError_1.AppError('User not found', 404);
    // Return the found user
    return user;
};
exports.getUserById = getUserById;
// Create a new user in the database
const createUser = async (data) => {
    // Hash the password before saving
    const hashedPassword = await bcryptjs_1.default.hash(data.password, 12);
    // prisma throws its own error (P2002) if the email already exists
    // because the 'email' field is marked as @unique in the schema.prisma file.
    // This error is caught by our centralized errorHandler middleware.
    const user = await prisma_1.prisma.user.create({
        data: {
            name: data.name, // Set the user's name
            email: data.email, // Set the user's email
            password: hashedPassword, // Set the hashed password
        },
    });
    // Return the newly created user object (including its generated ID)
    return user;
};
exports.createUser = createUser;
// Delete a user from the database by their ID
const deleteUser = async (id) => {
    // First, check if the user exists
    const user = await prisma_1.prisma.user.findUnique({ where: { id } });
    // If the user doesn't exist, throw a 404 error
    if (!user)
        throw new AppError_1.AppError('User not found', 404);
    // If the user exists, proceed with the deletion
    await prisma_1.prisma.user.delete({ where: { id } });
};
exports.deleteUser = deleteUser;
