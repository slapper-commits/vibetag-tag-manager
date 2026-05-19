import { NextRequest, NextResponse } from 'next/server'
import { getSite, updateSite, deleteSite } from '@/lib/sites'

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const site = await getSite(id)
  if (!site) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json(site)
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const body = await req.json()
  const site = await updateSite(id, body)
  return NextResponse.json(site)
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  await deleteSite(id)
  return new NextResponse(null, { status: 204 })
}
