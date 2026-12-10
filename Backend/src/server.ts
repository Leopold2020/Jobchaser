import cors from 'cors';
import 'dotenv/config';
import { sql } from 'drizzle-orm';
import express, {
  type NextFunction,
  type Request,
  type Response,
} from 'express';
import { db, initDatabase } from './database/index.js';
import authRoutes from './routes/auth-routes.js';
import jobRoutes from './routes/job-routes.js';
import userRoutes from './routes/user-routes.js';
import { checkForEnvVariable } from './utils/check-env-variable.js';

const app = express();
app.use(express.json());

const CORS_ORIGIN = checkForEnvVariable('CORS_ORIGIN');
const SERVER_PORT = Number(checkForEnvVariable('SERVER_PORT'));
const DATABASE_PORT = process.env['DATABASE_PORT'] ?? '5432';

app.use(cors({ origin: CORS_ORIGIN }));

app.use('/auth', authRoutes);
app.use('/jobs', jobRoutes);
app.use('/users', userRoutes);

app.get('/health', async (_request, response) => {
  try {
    const healthCheck = await db.execute(
      sql`SELECT 'Hello from Express and PostgreSQL!' AS greeting, current_database(), current_user, version()`
    );
    response.status(200).json({
      status: 'ok',
      database: healthCheck.rows[0],
    });
  } catch (error) {
    console.error('Database health check failed:', error);
    response.status(500).json({
      status: 'error',
      error: 'Database connection failed',
    });
  }
});

app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof SyntaxError && 'body' in err) {
    res.status(400).json({ error: 'Invalid JSON payload' });
    return;
  }
  console.error('Unhandled server error:', err);
  res.status(500).json({ error: 'Internal Server Error' });
});

initDatabase()
  .then(() => {
    console.log('Database tables verified.');
  })
  .catch((error) => {
    const details =
      error instanceof Error && error.message ? error.message : String(error);
    console.warn(
      'Could not initialize database tables on startup (check PostgreSQL / DATABASE_URL):',
      details
    );
  });

app.listen(SERVER_PORT, () => {
  console.log(
    `Express is running at http://localhost:${SERVER_PORT}. PostgreSQL port configured as ${DATABASE_PORT}. Check http://localhost:${SERVER_PORT}/health`
  );
});
