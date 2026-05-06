"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.protect = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
/**
 * Authentication Middleware ('protect')
 *
 * This middleware sits between the route and the controller. Its job is to verify that
 * the incoming request contains a valid JSON Web Token (JWT). If the token is valid,
 * the user is granted access to the route. If not, the request is rejected with a 401 error.
 */
const protect = (req, res, next) => {
    // 1. Check if the 'Authorization' header exists and follows the 'Bearer <token>' format
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        res.status(401).json({ message: 'No token provided' });
        return;
    }
    // 2. Extract just the token string (remove the "Bearer " prefix)
    const token = authHeader.split(' ')[1];
    try {
        // 3. Verify the token's cryptographic signature using our secret key.
        // If the token is invalid or expired, jwt.verify will throw an error,
        // jumping immediately to the catch block.
        const decoded = jsonwebtoken_1.default.verify(token, process.env.JWT_SECRET);
        // 4. Attach the decoded payload (e.g., userId and email) to the request object.
        // This makes the user's data accessible to any controller that runs after this middleware.
        req.user = decoded;
        // 5. Pass control to the next middleware or the route's controller
        next();
    }
    catch (error) {
        // 6. If verify() fails, return a 401 Unauthorized status
        res.status(401).json({ message: 'Invalid or expired token' });
    }
};
exports.protect = protect;
