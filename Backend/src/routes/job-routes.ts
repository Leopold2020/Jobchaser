import { desc, eq } from 'drizzle-orm';
import { Router, type Request, type Response } from 'express';
import { db } from '../database/index.js';
import { jobs } from '../database/schema.js';
import { getPgErrorCode, parsePositiveIntId } from '../utils/http-helpers.js';

const router = Router();

// GET /jobs - hämta alla jobb
router.get('/', async (_req: Request, res: Response) => {
  try {
    const allJobs = await db.select().from(jobs).orderBy(desc(jobs.id));
    res.status(200).json(allJobs);
  } catch (error) {
    console.error('Error fetching jobs:', error);
    res.status(500).json({ error: 'Failed to fetch jobs' });
  }
});

// GET /jobs/:id - hämta ett specifikt jobb
router.get('/:id', async (req: Request, res: Response) => {
  const id = parsePositiveIntId(req.params.id);
  if (id === null) {
    res.status(400).json({ error: 'Invalid job ID' });
    return;
  }

  try {
    const [job] = await db.select().from(jobs).where(eq(jobs.id, id));
    if (!job) {
      res.status(404).json({ error: 'Job not found' });
      return;
    }

    res.status(200).json(job);
  } catch (error) {
    console.error('Error fetching job:', error);
    res.status(500).json({ error: 'Failed to fetch job' });
  }
});

// POST /jobs - skapa ett nytt jobb
router.post('/', async (req: Request, res: Response) => {
  const {
    userId,
    company,
    logo,
    position,
    role,
    level,
    postedAt,
    contract,
    location,
    languages,
    tools,
  } = req.body ?? {};

  if (
    typeof company !== 'string' ||
    !company.trim() ||
    typeof position !== 'string' ||
    !position.trim() ||
    typeof contract !== 'string' ||
    !contract.trim() ||
    typeof location !== 'string' ||
    !location.trim()
  ) {
    res.status(400).json({
      error: 'company, position, contract, and location are required strings',
    });
    return;
  }

  const parsedUserId =
    typeof userId === 'number'
      ? Number.isSafeInteger(userId) && userId > 0
        ? userId
        : null
      : parsePositiveIntId(typeof userId === 'string' ? userId : undefined);

  if (parsedUserId === null) {
    res.status(400).json({ error: 'userId must be a valid positive integer' });
    return;
  }

  try {
    const [createdJob] = await db
      .insert(jobs)
      .values({
        userId: parsedUserId,
        company: company.trim(),
        logo: typeof logo === 'string' ? logo.trim() : '',
        position: position.trim(),
        role: typeof role === 'string' && role.trim() ? role.trim() : 'Frontend',
        level: typeof level === 'string' ? level.trim() : '',
        postedAt:
          typeof postedAt === 'string' && postedAt.trim()
            ? postedAt.trim()
            : 'Nyss',
        contract: contract.trim(),
        location: location.trim(),
        languages: Array.isArray(languages)
          ? languages.filter((item): item is string => typeof item === 'string')
          : [],
        tools: Array.isArray(tools)
          ? tools.filter((item): item is string => typeof item === 'string')
          : [],
      })
      .returning();

    res.status(201).json(createdJob);
  } catch (error) {
    if (getPgErrorCode(error) === '23503') {
      res.status(400).json({ error: 'Referenced user does not exist' });
      return;
    }
    console.error('Error creating job:', error);
    res.status(500).json({ error: 'Failed to create job' });
  }
});

// PUT / PATCH /jobs/:id - uppdatera ett jobb
async function updateJobHandler(req: Request, res: Response) {
  const id = parsePositiveIntId(req.params.id);
  if (id === null) {
    res.status(400).json({ error: 'Invalid job ID' });
    return;
  }

  const body = req.body ?? {};
  const updates: Partial<typeof jobs.$inferInsert> = {};

  if (typeof body.company === 'string' && body.company.trim()) {
    updates.company = body.company.trim();
  }
  if (typeof body.logo === 'string') {
    updates.logo = body.logo.trim();
  }
  if (typeof body.position === 'string' && body.position.trim()) {
    updates.position = body.position.trim();
  }
  if (typeof body.role === 'string') {
    updates.role = body.role.trim();
  }
  if (typeof body.level === 'string') {
    updates.level = body.level.trim();
  }
  if (typeof body.postedAt === 'string') {
    updates.postedAt = body.postedAt.trim();
  }
  if (typeof body.contract === 'string' && body.contract.trim()) {
    updates.contract = body.contract.trim();
  }
  if (typeof body.location === 'string' && body.location.trim()) {
    updates.location = body.location.trim();
  }
  if (Array.isArray(body.languages)) {
    updates.languages = body.languages.filter(
      (item: unknown): item is string => typeof item === 'string'
    );
  }
  if (Array.isArray(body.tools)) {
    updates.tools = body.tools.filter(
      (item: unknown): item is string => typeof item === 'string'
    );
  }

  if (Object.keys(updates).length === 0) {
    res.status(400).json({ error: 'No valid fields provided for update' });
    return;
  }

  try {
    const [updatedJob] = await db
      .update(jobs)
      .set(updates)
      .where(eq(jobs.id, id))
      .returning();

    if (!updatedJob) {
      res.status(404).json({ error: 'Job not found' });
      return;
    }

    res.status(200).json(updatedJob);
  } catch (error) {
    console.error('Error updating job:', error);
    res.status(500).json({ error: 'Failed to update job' });
  }
}

router.patch('/:id', updateJobHandler);
router.put('/:id', updateJobHandler);

// DELETE /jobs/:id - ta bort ett jobb
router.delete('/:id', async (req: Request, res: Response) => {
  const id = parsePositiveIntId(req.params.id);
  if (id === null) {
    res.status(400).json({ error: 'Invalid job ID' });
    return;
  }

  try {
    const [deletedJob] = await db
      .delete(jobs)
      .where(eq(jobs.id, id))
      .returning();

    if (!deletedJob) {
      res.status(404).json({ error: 'Job not found' });
      return;
    }

    res.status(200).json({ message: 'Job deleted', job: deletedJob });
  } catch (error) {
    console.error('Error deleting job:', error);
    res.status(500).json({ error: 'Failed to delete job' });
  }
});

export default router;
