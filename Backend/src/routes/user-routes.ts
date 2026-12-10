import bcrypt from 'bcryptjs';
import { desc, eq } from 'drizzle-orm';
import { Router, type Request, type Response } from 'express';
import { db } from '../database/index.js';
import { users } from '../database/schema.js';
import { getPgErrorCode, parsePositiveIntId } from '../utils/http-helpers.js';

const router = Router();

// GET /users - hämta alla användare (utan lösenordshash)
router.get('/', async (_req: Request, res: Response) => {
  try {
    const allUsers = await db
      .select({
        id: users.id,
        name: users.name,
        email: users.email,
        createdAt: users.createdAt,
      })
      .from(users)
      .orderBy(desc(users.id));

    res.status(200).json(allUsers);
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// POST /users - skapa användare (med hashat lösenord)
router.post('/', async (req: Request, res: Response) => {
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
    const passwordHash = await bcrypt.hash(password, 10);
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

    res.status(201).json(createdUser);
  } catch (error) {
    if (getPgErrorCode(error) === '23505') {
      res.status(409).json({ error: 'A user with this email already exists' });
      return;
    }
    console.error('Error creating user:', error);
    res.status(500).json({ error: 'Failed to create user' });
  }
});

// GET /users/:id - hämta användare med kopplade jobb via Drizzle-relation
router.get('/:id', async (req: Request, res: Response) => {
  const id = parsePositiveIntId(req.params.id);
  if (id === null) {
    res.status(400).json({ error: 'Invalid user ID' });
    return;
  }

  try {
    const userWithJobs = await db.query.users.findFirst({
      where: eq(users.id, id),
      columns: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
      },
      with: {
        jobs: true,
      },
    });

    if (!userWithJobs) {
      res.status(404).json({ error: 'User not found' });
      return;
    }

    res.status(200).json(userWithJobs);
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

export default router;
