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
// Import the Router class from Express to define application routes
const express_1 = require("express");
// Import the user controller which contains the logic for each endpoint
const userController = __importStar(require("../controllers/userController"));
// Create a new router instance
const router = (0, express_1.Router)();
// Define HTTP GET route for the root path ('/') to fetch all users
router.get('/', userController.getAllUsers);
// Define HTTP GET route with a path parameter (':id') to fetch a specific user
router.get('/:id', userController.getUserById);
// Define HTTP POST route for the root path ('/') to create a new user
router.post('/', userController.createUser);
// Define HTTP DELETE route with a path parameter (':id') to remove a specific user
router.delete('/:id', userController.deleteUser);
// Export the router so it can be mounted in the main app.ts file
exports.default = router;
