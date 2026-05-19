import Link from 'next/link'
import { listSites } from '@/lib/sites'
import { SiteTable } from '@/components/SiteTable'
import { initDb } from '@/lib/db'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  await initDb()
  const sites = await listSites()

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Sites</h1>
          <p className="text-sm text-gray-500 mt-1">{sites.length} site{sites.length !== 1 ? 's' : ''} registered</p>
        </div>
        <Link
          href="/sites/new"
          className="px-4 py-2 bg-black text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition"
        >
          + Add Site
        </Link>
      </div>
      <SiteTable sites={sites} />
    </div>
  )
}
