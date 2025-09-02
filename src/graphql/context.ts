import { PrismaClient } from '@prisma/client';

export const prisma = new PrismaClient();

export type Context = {
  prisma: PrismaClient;
  viewerId?: string | null;
};

export function createContext(): Context {
  return {
    prisma,
    viewerId: null, // We’ll use this later for authentication
  };
}
