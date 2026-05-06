// src/services/auth.service.ts
import bcrypt from 'bcryptjs';
import jwt, { SignOptions } from 'jsonwebtoken';
import { prisma } from '../lib/prisma';
import { RegisterDto, LoginDto, AuthJwtPayload } from '../types/authTypes';
import { AppError } from '../types/AppError';

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = (process.env.JWT_EXPIRES_IN as SignOptions['expiresIn']) ?? '7d';

if (!JWT_SECRET) {
    throw new Error('JWT_SECRET is not defined');
}


export const generateToken = (payload: AuthJwtPayload): string => {
    return jwt.sign(payload, JWT_SECRET, {
        expiresIn: JWT_EXPIRES_IN,
    });
};

export const register = async (data: RegisterDto) => {
    // check if email already exists
    const existing = await prisma.user.findUnique({
        where: { email: data.email },
    });
    if (existing) throw new AppError('Email already in use', 409);

    // hash password — 12 = salt rounds (cost factor)
    // higher = slower = harder to brute force
    const hashedPassword = await bcrypt.hash(data.password, 12);

    const user = await prisma.user.create({
        data: {
            name: data.name,
            email: data.email,
            password: hashedPassword,
        },
    });

    // never return password — even hashed
    const { password, ...userWithoutPassword } = user;

    const token = generateToken({ userId: user.id, email: user.email });

    return { user: userWithoutPassword, token };
};

export const login = async (data: LoginDto) => {
    const user = await prisma.user.findUnique({
        where: { email: data.email },
    });

    // don't say "user not found" — gives attackers info
    // always say "invalid credentials" for both wrong email + wrong password
    if (!user) throw new AppError('Invalid credentials', 401);

    const passwordMatch = await bcrypt.compare(data.password, user.password);
    if (!passwordMatch) throw new AppError('Invalid credentials', 401);

    const { password, ...userWithoutPassword } = user;
    const token = generateToken({ userId: user.id, email: user.email });

    return { user: userWithoutPassword, token };
};