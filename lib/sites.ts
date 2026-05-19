'use server'

import { sql } from './db'
import { revalidatePath } from 'next/cache'

export interface Site {
  id: string
  name: string
  url: string
  site_key: string
  tag_host: string
  created_at: string
}

export async function listSites(): Promise<Site[]> {
  const rows = await sql`SELECT * FROM sites ORDER BY created_at DESC`
  return rows as Site[]
}

export async function getSite(id: string): Promise<Site | null> {
  const rows = await sql`SELECT * FROM sites WHERE id = ${id}`
  return (rows[0] as Site) ?? null
}

export async function createSite(data: { name: string; url: string; site_key: string; tag_host?: string }): Promise<Site> {
  const rows = await sql`
    INSERT INTO sites (name, url, site_key, tag_host)
    VALUES (${data.name}, ${normalizeUrl(data.url)}, ${data.site_key}, ${data.tag_host ?? 'https://vibe-tag.vercel.app'})
    RETURNING *
  `
  revalidatePath('/')
  return rows[0] as Site
}

export async function updateSite(id: string, data: Partial<{ name: string; url: string; site_key: string; tag_host: string }>): Promise<Site> {
  const rows = await sql`
    UPDATE sites SET
      name     = COALESCE(${data.name ?? null}, name),
      url      = COALESCE(${data.url ? normalizeUrl(data.url) : null}, url),
      site_key = COALESCE(${data.site_key ?? null}, site_key),
      tag_host = COALESCE(${data.tag_host ?? null}, tag_host)
    WHERE id = ${id}
    RETURNING *
  `
  revalidatePath('/')
  revalidatePath(`/sites/${id}`)
  return rows[0] as Site
}

export async function deleteSite(id: string): Promise<void> {
  await sql`DELETE FROM sites WHERE id = ${id}`
  revalidatePath('/')
}

function normalizeUrl(url: string): string {
  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    return `https://${url}`
  }
  return url.replace(/\/$/, '')
}
