import { PrismaClient } from '@prisma/client';
import jwt from 'jsonwebtoken'; // or use Auth0 SDK

const prisma = new PrismaClient();

export interface Context {
  prisma: PrismaClient;
  user?: any;
}

export async function createContext({ req }: any): Promise<Context> {
  let user = null;
  const authHeader = req.headers.authorization || '';
  if (authHeader.startsWith('Bearer ')) {
    const token = authHeader.replace('Bearer ', '');
    try {
      // Verify JWT (Auth0 example)
      user = jwt.decode(token);
    } catch (err) {
      console.error('JWT verification failed', err);
    }
  }
  return { prisma, user };
}
