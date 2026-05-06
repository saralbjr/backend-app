"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.register = exports.generateToken = void 0;
// src/services/auth.service.ts
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const prisma_1 = require("../lib/prisma");
const AppError_1 = require("../types/AppError");
const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN ?? '7d';
if (!JWT_SECRET) {
    throw new Error('JWT_SECRET is not defined');
}
const generateToken = (payload) => {
    return jsonwebtoken_1.default.sign(payload, JWT_SECRET, {
        expiresIn: JWT_EXPIRES_IN,
    });
};
exports.generateToken = generateToken;
const register = async (data) => {
    // check if email already exists
    const existing = await prisma_1.prisma.user.findUnique({
        where: { email: data.email },
    });
    if (existing)
        throw new AppError_1.AppError('Email already in use', 409);
    // hash password — 12 = salt rounds (cost factor)
    // higher = slower = harder to brute force
    const hashedPassword = await bcryptjs_1.default.hash(data.password, 12);
    const user = await prisma_1.prisma.user.create({
        data: {
            name: data.name,
            email: data.email,
            password: hashedPassword,
        },
    });
    // never return password — even hashed
    const { password, ...userWithoutPassword } = user;
    const token = (0, exports.generateToken)({ userId: user.id, email: user.email });
    return { user: userWithoutPassword, token };
};
exports.register = register;
const login = async (data) => {
    const user = await prisma_1.prisma.user.findUnique({
        where: { email: data.email },
    });
    // don't say "user not found" — gives attackers info
    // always say "invalid credentials" for both wrong email + wrong password
    if (!user)
        throw new AppError_1.AppError('Invalid credentials', 401);
    const passwordMatch = await bcryptjs_1.default.compare(data.password, user.password);
    if (!passwordMatch)
        throw new AppError_1.AppError('Invalid credentials', 401);
    const { password, ...userWithoutPassword } = user;
    const token = (0, exports.generateToken)({ userId: user.id, email: user.email });
    return { user: userWithoutPassword, token };
};
exports.login = login;
