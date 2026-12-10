-- JobChaser database schema (Week 8)
-- One-to-many relation: one user can own many jobs.

CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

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

-- Example INSERT and SELECT queries:
-- INSERT INTO users (name, email, password_hash)
-- VALUES ('Anna Andersson', 'anna@example.com', 'placeholder_hash')
-- RETURNING id, name, email;
--
-- INSERT INTO jobs (user_id, company, position, contract, location, languages)
-- VALUES (1, 'Acme AB', 'Frontend Developer', 'Full Time', 'Stockholm', ARRAY['TypeScript', 'React'])
-- RETURNING *;
--
-- SELECT jobs.*, users.name AS owner_name
-- FROM jobs
-- JOIN users ON users.id = jobs.user_id;
