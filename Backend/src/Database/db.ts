import 'dotenv/config';
import { Pool } from 'pg';
import { checkForEnvVariable } from '../utils/check-env-variable.js';

const DATABASE_URL = checkForEnvVariable('DATABASE_URL');

export const pool = new Pool({
  connectionString: DATABASE_URL,
});

export async function initDatabase(): Promise<void> {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(255) NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS jobs (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      company VARCHAR(150) NOT NULL,
      logo TEXT DEFAULT '',
      position VARCHAR(150) NOT NULL,
      role VARCHAR(80) DEFAULT 'Frontend',
      level VARCHAR(80) DEFAULT '',
      posted_at VARCHAR(50) DEFAULT 'Nyss',
      contract VARCHAR(50) NOT NULL,
      location VARCHAR(120) NOT NULL,
      languages TEXT[] NOT NULL DEFAULT '{}',
      tools TEXT[] NOT NULL DEFAULT '{}',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
}

export async function testDatabaseQueries(): Promise<void> {
  await initDatabase();

  const userResult = await pool.query<{ id: number; name: string; email: string }>(
    `
      INSERT INTO users (name, email, password_hash)
      VALUES ($1, $2, $3)
      ON CONFLICT (email) DO UPDATE SET name = EXCLUDED.name
      RETURNING id, name, email;
    `,
    ['Demo Användare', 'demo@jobchaser.se', 'placeholder_hash']
  );

  const user = userResult.rows[0];

  const existingJobs = await pool.query<{ id: number }>(
    'SELECT id FROM jobs WHERE user_id = $1 LIMIT 1;',
    [user.id]
  );

  if (existingJobs.rowCount === 0) {
    await pool.query(
      `
        INSERT INTO jobs (user_id, company, position, role, level, posted_at, contract, location, languages, tools)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10);
      `,
      [
        user.id,
        'Photosnap',
        'Senior Frontend Developer',
        'Frontend',
        'Senior',
        '1d ago',
        'Full Time',
        'Remote',
        ['HTML', 'CSS', 'JavaScript'],
        ['React'],
      ]
    );
  }

  const jobsResult = await pool.query(
    `
      SELECT jobs.id, jobs.company, jobs.position, jobs.location, users.name AS author
      FROM jobs
      JOIN users ON users.id = jobs.user_id
      ORDER BY jobs.id DESC;
    `
  );

  console.log('Users row:', user);
  console.log('Jobs rows:', jobsResult.rows);
}

// Allow running directly with `npx tsx src/database/db.ts` to test CREATE/INSERT/SELECT
const isDirectRun = process.argv[1]?.endsWith('db.ts');
if (isDirectRun) {
  testDatabaseQueries()
    .then(() => {
      console.log('SQL test queries succeeded.');
    })
    .catch((error) => {
      console.error('SQL test queries failed:', error);
      process.exitCode = 1;
    })
    .finally(async () => {
      await pool.end();
    });
}
