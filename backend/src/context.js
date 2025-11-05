// backend/src/context.js
import jwt from 'jsonwebtoken';
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export function createContext({ req }) {
  const token = req.headers.authorization?.replace('Bearer ', '');
  let user = null;
  if (token) {
    try {
      user = jwt.verify(token, process.env.JWT_SECRET);
    } catch (e) {
      user = null;
    }
  }
  return { prisma, user };
}
