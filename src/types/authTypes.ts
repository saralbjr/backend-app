/**
 * Data Transfer Object (DTO) for User Registration.
 * Defines the required fields when a new user signs up.
 */
export interface RegisterDto {
    name: string;
    email: string;
    password: string; // The raw, unhashed password from the client
}

/**
 * Data Transfer Object (DTO) for User Login.
 * Defines the required fields when an existing user attempts to log in.
 */
export interface LoginDto {
    email: string;
    password: string; // The raw, unhashed password to be verified
}

/**
 * The payload encoded inside the JSON Web Token (JWT).
 * This data is signed (but not encrypted) and will be decoded by the authMiddleware
 * to identify the currently authenticated user.
 */
export interface AuthJwtPayload {
    userId: number; // The database ID of the user
    email: string;  // The user's email address
}