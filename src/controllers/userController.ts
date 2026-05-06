// Import necessary types from express and the user service layer
import { Request, Response, NextFunction } from 'express';
import * as userService from '../services/userService';

// Controller to handle the request for getting all users
export const getAllUsers = async (
  req: Request, res: Response, next: NextFunction
): Promise<void> => {
  try {
    // Call the service to fetch all users from the database
    const users = await userService.getAllUsers();
    // Respond with a 200 OK status and the list of users in JSON format
    res.status(200).json(users);
  } catch (error) {
    // If an error occurs, pass it to the centralized error handler middleware
    next(error);
  }
};

// Controller to handle the request for getting a single user by ID
export const getUserById = async (
  req: Request, res: Response, next: NextFunction
): Promise<void> => {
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
  } catch (error) {
    // Pass any errors (like 404 from service) to the centralized error handler
    next(error);
  }
};

// Controller to handle the request for creating a new user
export const createUser = async (
  req: Request, res: Response, next: NextFunction
): Promise<void> => {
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
  } catch (error) {
    // Handle errors (e.g., duplicate email) via next(error)
    next(error);
  }
};

// Controller to handle the request for deleting a user by ID
export const deleteUser = async (
  req: Request, res: Response, next: NextFunction
): Promise<void> => {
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
  } catch (error) {
    // Handle errors (e.g., user not found) via next(error)
    next(error);
  }
};