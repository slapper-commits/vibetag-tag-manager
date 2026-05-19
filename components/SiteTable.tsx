'use client'

import Link from 'next/link'
import { HealthBadge } from './HealthBadge'
import type { Site } from '@/lib/sites'

export function SiteTable({ sites }: { sites: Site[] }) {
  if (sites.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        <p className="text-lg">No sites yet.</p>
        <Link href="/sites/new" className="mt-4 inline-block text-sm text-black underline">
          Add your first site →
        </Link>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-50 text-left text-xs text-gray-500 uppercase tracking-wide">
            <th className="px-4 py-3 font-medium">Name</th>
            <th className="px-4 py-3 font-medium">URL</th>
            <th className="px-4 py-3 font-medium">Site Key</th>
            <th className="px-4 py-3 font-medium">Tag Host</th>
            <th className="px-4 py-3 font-medium">Health</th>
            <th className="px-4 py-3 font-medium"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {sites.map(site => (
            <tr key={site.id} className="hover:bg-gray-50 transition">
              <td className="px-4 py-3 font-medium">{site.name}</td>
              <td className="px-4 py-3">
                <a
                  href={site.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline truncate max-w-[200px] block"
                >
                  {site.url.replace(/^https?:\/\//, '')}
                </a>
              </td>
              <td className="px-4 py-3 font-mono text-xs text-gray-700 bg-gray-50">{site.site_key}</td>
              <td className="px-4 py-3 text-xs text-gray-400 truncate max-w-[160px]">
                {site.tag_host.replace(/^https?:\/\//, '')}
              </td>
              <td className="px-4 py-3">
                <HealthBadge url={site.url} siteKey={site.site_key} />
              </td>
              <td className="px-4 py-3 text-right">
                <Link href={`/sites/${site.id}`} className="text-xs text-gray-500 hover:text-black">
                  Manage →
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
