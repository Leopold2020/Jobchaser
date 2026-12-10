import cors from 'cors';
import 'dotenv/config';
import express from 'express';
import { initDatabase, pool } from './database/index.js';
import { checkForEnvVariable } from './utils/check-env-variable.js';

const app = express();
app.use(express.json());

const CORS_ORIGIN = checkForEnvVariable('CORS_ORIGIN');
const SERVER_PORT = Number(checkForEnvVariable('SERVER_PORT'));
const DATABASE_PORT = process.env['DATABASE_PORT'] ?? '5432';

app.use(cors({ origin: CORS_ORIGIN }));

app.get('/health', async (_request, response) => {
  try {
    const healthCheck = await pool.query(
      "SELECT 'Hello from Express and PostgreSQL!' AS greeting, current_database(), current_user, version()"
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

initDatabase()
  .then(() => {
    console.log('Database tables verified.');
  })
  .catch((error) => {
    const details =
      error instanceof Error && error.message
        ? error.message
        : String(error);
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
