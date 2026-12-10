import bcrypt from 'bcryptjs';
import { eq } from 'drizzle-orm';
import { Router, type Request, type Response } from 'express';
import jwt from 'jsonwebtoken';
import { db } from '../database/index.js';
import { users } from '../database/schema.js';
import { requireAuth } from '../middleware/auth-middleware.js';
import { checkForEnvVariable } from '../utils/check-env-variable.js';
import { getPgErrorCode } from '../utils/http-helpers.js';

const router = Router();
const SALT_ROUNDS = 10;

function createToken(user: { id: number; email: string; name: string }): string {
  const secret = checkForEnvVariable('JWT_SECRET');
  return jwt.sign(
    {
      sub: String(user.id),
      email: user.email,
      name: user.name,
    },
    secret,
    { expiresIn: '7d' }
  );
}

// POST /auth/signup - skapa konto och returnera användare + JWT
router.post('/signup', async (req: Request, res: Response) => {
  const { name, email, password } = req.body ?? {};

  if (
    typeof name !== 'string' ||
    !name.trim() ||
    typeof email !== 'string' ||
    !email.trim() ||
    typeof password !== 'string' ||
    password.length < 6
  ) {
    res.status(400).json({
      error: 'name, email, and password (at least 6 characters) are required',
    });
    return;
  }

  try {
    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
    const [createdUser] = await db
      .insert(users)
      .values({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        passwordHash,
      })
      .returning({
        id: users.id,
        name: users.name,
        email: users.email,
        createdAt: users.createdAt,
      });

    const token = createToken(createdUser);
    res.status(201).json({
      user: createdUser,
      token,
    });
  } catch (error) {
    if (getPgErrorCode(error) === '23505') {
      res.status(409).json({ error: 'A user with this email already exists' });
      return;
    }
    console.error('Error during signup:', error);
    res.status(500).json({ error: 'Failed to create account' });
  }
});

// POST /auth/signin - verifiera lösenord och returnera JWT
router.post('/signin', async (req: Request, res: Response) => {
  const { email, password } = req.body ?? {};

  if (
    typeof email !== 'string' ||
    !email.trim() ||
    typeof password !== 'string' ||
    !password
  ) {
    res.status(400).json({ error: 'email and password are required' });
    return;
  }

  try {
    const normalizedEmail = email.trim().toLowerCase();
    const [existingUser] = await db
      .select()
      .from(users)
      .where(eq(users.email, normalizedEmail));

    if (!existingUser) {
      res.status(401).json({ error: 'Invalid email or password' });
      return;
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      existingUser.passwordHash
    );
    if (!isPasswordValid) {
      res.status(401).json({ error: 'Invalid email or password' });
      return;
    }

    const safeUser = {
      id: existingUser.id,
      name: existingUser.name,
      email: existingUser.email,
      createdAt: existingUser.createdAt,
    };

    const token = createToken(safeUser);
    res.status(200).json({
      user: safeUser,
      token,
    });
  } catch (error) {
    console.error('Error during signin:', error);
    res.status(500).json({ error: 'Failed to sign in' });
  }
});

// GET /auth/me - hämta inloggad användare från token
router.get('/me', requireAuth, (req: Request, res: Response) => {
  res.status(200).json({ user: req.user });
});

export default router;
