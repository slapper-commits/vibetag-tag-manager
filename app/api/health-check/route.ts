import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const { url, site_key } = await req.json()
  if (!url) return NextResponse.json({ status: 'error', message: 'URL required' }, { status: 400 })

  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'VibeTag-HealthCheck/1.0' },
      signal: AbortSignal.timeout(8000),
      next: { revalidate: 0 },
    })

    if (!res.ok) {
      return NextResponse.json({ status: 'error', message: `HTTP ${res.status}` })
    }

    const html = await res.text()
    const hasTag = html.includes('tag.js')
    const hasAntiFlicker = html.includes('vt-antiflicker') || html.includes('__vtAntiFlicker')

    if (!hasTag) {
      return NextResponse.json({ status: 'not-found' })
    }

    // Check if the site_key matches what's in the HTML
    const keyMatch = site_key ? html.includes(`site=${site_key}`) : true

    return NextResponse.json({
      status: 'installed',
      antiFlicker: hasAntiFlicker,
      keyMatch,
    })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    return NextResponse.json({ status: 'error', message })
  }
}
