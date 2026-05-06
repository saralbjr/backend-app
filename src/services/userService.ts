// Import the prisma client instance to interact with the database
import { prisma } from '../lib/prisma';
import bcrypt from 'bcryptjs';
// Import type definitions for user creation and custom error handling
import { CreateUserDto } from '../types/userTypes';
import { AppError } from '../types/AppError';

// Fetch all users from the database
export const getAllUsers = async () => {
  // Uses prisma to find and return all records in the 'user' table
  return await prisma.user.findMany();
};

// Fetch a single user by their unique ID
export const getUserById = async (id: number) => {
  // Query the database for a user matching the provided ID
  const user = await prisma.user.findUnique({
    where: { id },
  });

  // If no user is found, throw a custom 404 error
  if (!user) throw new AppError('User not found', 404);
  
  // Return the found user
  return user;
};

// Create a new user in the database
export const createUser = async (data: CreateUserDto) => {
  // Hash the password before saving
  const hashedPassword = await bcrypt.hash(data.password, 12);

  // prisma throws its own error (P2002) if the email already exists
  // because the 'email' field is marked as @unique in the schema.prisma file.
  // This error is caught by our centralized errorHandler middleware.
  const user = await prisma.user.create({
    data: {
      name: data.name,   // Set the user's name
      email: data.email, // Set the user's email
      password: hashedPassword, // Set the hashed password
    },
  });

  // Return the newly created user object (including its generated ID)
  return user;
};

// Delete a user from the database by their ID
export const deleteUser = async (id: number) => {
  // First, check if the user exists
  const user = await prisma.user.findUnique({ where: { id } });
  
  // If the user doesn't exist, throw a 404 error
  if (!user) throw new AppError('User not found', 404);

  // If the user exists, proceed with the deletion
  await prisma.user.delete({ where: { id } });
};