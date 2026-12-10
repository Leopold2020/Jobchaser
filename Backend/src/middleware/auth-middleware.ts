import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { checkForEnvVariable } from '../utils/check-env-variable.js';

export interface AuthUser {
  id: number;
  email: string;
  name: string;
}

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      user?: AuthUser;
    }
  }
}

interface JwtPayloadShape {
  sub?: string | number;
  email?: string;
  name?: string;
}

export function requireAuth(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Missing or invalid Authorization header' });
    return;
  }

  const token = authHeader.slice('Bearer '.length).trim();
  if (!token) {
    res.status(401).json({ error: 'Missing bearer token' });
    return;
  }

  try {
    const secret = checkForEnvVariable('JWT_SECRET');
    const decoded = jwt.verify(token, secret) as JwtPayloadShape;

    const userId =
      typeof decoded.sub === 'number'
        ? decoded.sub
        : typeof decoded.sub === 'string'
          ? Number(decoded.sub)
          : NaN;

    if (!Number.isSafeInteger(userId) || userId <= 0 || !decoded.email || !decoded.name) {
      res.status(401).json({ error: 'Invalid token payload' });
      return;
    }

    req.user = {
      id: userId,
      email: decoded.email,
      name: decoded.name,
    };

    next();
  } catch (error) {
    console.warn(
      'JWT verification failed:',
      error instanceof Error ? error.message : error
    );
    res.status(401).json({ error: 'Invalid or expired token' });
  }
}
