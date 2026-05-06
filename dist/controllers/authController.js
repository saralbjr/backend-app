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
exports.getMe = exports.login = exports.register = void 0;
const authService = __importStar(require("../services/authService"));
/**
 * Controller for handling User Registration requests.
 * Extracts user details from the request body, validates them, and passes them to the authService.
 */
const register = async (req, res, next) => {
    // 1. Extract data from the incoming request body
    const { name, email, password } = req.body;
    // 2. Perform basic validation to ensure all required fields are present
    if (!name || !email || !password) {
        res.status(400).json({ message: 'All fields required' });
        return;
    }
    try {
        // 3. Call the business logic layer (authService) to create the user and generate a token
        const result = await authService.register({ name, email, password });
        // 4. Return a 201 (Created) status code along with the user data and token
        res.status(201).json(result);
    }
    catch (error) {
        // 5. If any error occurs (e.g., email already exists), pass it to the global error handler
        next(error);
    }
};
exports.register = register;
/**
 * Controller for handling User Login requests.
 * Verifies credentials and returns a JWT if successful.
 */
const login = async (req, res, next) => {
    // 1. Extract login credentials
    const { email, password } = req.body;
    // 2. Basic validation
    if (!email || !password) {
        res.status(400).json({ message: 'Email and password required' });
        return;
    }
    try {
        // 3. Call the business logic layer to verify the password and generate a token
        const result = await authService.login({ email, password });
        // 4. Return a 200 (OK) status code with the user data and token
        res.status(200).json(result);
    }
    catch (error) {
        // 5. Pass errors (like Invalid Credentials) to the global error handler
        next(error);
    }
};
exports.login = login;
/**
 * Controller for fetching the currently authenticated user's profile.
 * This route is intended to be protected by the 'protect' middleware.
 */
const getMe = async (req, res, next) => {
    try {
        // The 'protect' middleware has already verified the JWT and attached the decoded payload to req.user.
        // We simply return that data to the client.
        res.status(200).json({ user: req.user });
    }
    catch (error) {
        next(error);
    }
};
exports.getMe = getMe;
