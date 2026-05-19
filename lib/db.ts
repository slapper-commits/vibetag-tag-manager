import { neon } from '@neondatabase/serverless'

if (!process.env.NEON_DATABASE_URL) {
  throw new Error('NEON_DATABASE_URL environment variable is not set')
}

export const sql = neon(process.env.NEON_DATABASE_URL)

export async function initDb() {
  await sql`
    CREATE TABLE IF NOT EXISTS sites (
      id          TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
      name        TEXT NOT NULL,
      url         TEXT NOT NULL,
      site_key    TEXT NOT NULL,
      tag_host    TEXT NOT NULL DEFAULT 'https://vibe-tag.vercel.app',
      created_at  TIMESTAMPTZ DEFAULT now()
    )
  `
}
