// Shared database connection. The connection string is read from the
// DATABASE_URL environment variable (set in the Vercel dashboard) — it is
// NEVER written into the code or committed to GitHub.
//
// We create the connection lazily (inside getSql, called per request) instead
// of at module load, so a missing env var returns a clean error message
// rather than crashing the whole serverless function on startup.
const { neon } = require('@neondatabase/serverless');

function getSql() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error(
      'DATABASE_URL is not set for this deployment. Add it in Vercel ' +
      '(Settings → Environment Variables) and redeploy.'
    );
  }
  return neon(url);
}

module.exports = { getSql };
