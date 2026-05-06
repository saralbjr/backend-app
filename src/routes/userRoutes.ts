// Import the Router class from Express to define application routes
import { Router } from 'express';
// Import the user controller which contains the logic for each endpoint
import * as userController from '../controllers/userController';

// Create a new router instance
const router = Router();

// Define HTTP GET route for the root path ('/') to fetch all users
router.get('/',     userController.getAllUsers);

// Define HTTP GET route with a path parameter (':id') to fetch a specific user
router.get('/:id',  userController.getUserById);

// Define HTTP POST route for the root path ('/') to create a new user
router.post('/',    userController.createUser);

// Define HTTP DELETE route with a path parameter (':id') to remove a specific user
router.delete('/:id', userController.deleteUser);

// Export the router so it can be mounted in the main app.ts file
export default router;