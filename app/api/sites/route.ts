import { NextRequest, NextResponse } from 'next/server'
import { createSite, listSites } from '@/lib/sites'
import { initDb } from '@/lib/db'

export async function GET() {
  await initDb()
  const sites = await listSites()
  return NextResponse.json(sites)
}

export async function POST(req: NextRequest) {
  await initDb()
  const body = await req.json()
  if (!body.name || !body.url || !body.site_key) {
    return NextResponse.json({ error: 'name, url, and site_key are required' }, { status: 400 })
  }
  const site = await createSite(body)
  return NextResponse.json(site, { status: 201 })
}
