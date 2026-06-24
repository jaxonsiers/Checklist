// Shared database connection. The connection string is read from the
// DATABASE_URL environment variable (set in the Vercel dashboard) — it is
// NEVER written into the code or committed to GitHub.
const { neon } = require('@neondatabase/serverless');

if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL environment variable is not set.');
}

const sql = neon(process.env.DATABASE_URL);

module.exports = { sql };
