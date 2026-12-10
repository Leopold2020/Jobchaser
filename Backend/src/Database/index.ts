import { drizzle } from 'drizzle-orm/node-postgres';
import { initDatabase, pool, testDatabaseQueries } from './db.js';
import * as schema from './schema.js';

export const db = drizzle(pool, { schema });

export { initDatabase, pool, schema, testDatabaseQueries };
