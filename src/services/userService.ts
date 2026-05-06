// src/services/user.service.ts
import { prisma } from '../lib/prisma';
import { getOrSet, invalidate, invalidatePattern } from '../lib/cache';
import { CreateUserDto } from '../types/userTypes';
import { AppError } from '../types/AppError';

export const getAllUsers = async () => {
  return getOrSet(
    'users:all',                    // cache key
    () => prisma.user.findMany(),   // fetch if cache miss
    120                             // cache for 2 minutes
  );
};

export const getUserById = async (id: number) => {
  return getOrSet(
    `users:${id}`,
    async () => {
      const user = await prisma.user.findUnique({ where: { id } });
      if (!user) throw new AppError('User not found', 404);
      return user;
    },
    120
  );
};

export const createUser = async (data: CreateUserDto) => {
  const user = await prisma.user.create({ data });

  // invalidate users list — it's now stale
  await invalidate('users:all');

  return user;
};

export const deleteUser = async (id: number) => {
  const user = await prisma.user.findUnique({ where: { id } });
  if (!user) throw new AppError('User not found', 404);

  await prisma.user.delete({ where: { id } });

  // invalidate both list and individual cache
  await invalidate('users:all');
  await invalidate(`users:${id}`);
};