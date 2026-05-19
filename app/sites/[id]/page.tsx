'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { SnippetBox } from '@/components/SnippetBox'
import { HealthBadge } from '@/components/HealthBadge'

interface Site {
  id: string
  name: string
  url: string
  site_key: string
  tag_host: string
  created_at: string
}

export default function SitePage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter()
  const [site, setSite] = useState<Site | null>(null)
  const [editing, setEditing] = useState(false)
  const [loading, setLoading] = useState(false)
  const [id, setId] = useState<string>('')

  useEffect(() => {
    params.then(p => {
      setId(p.id)
      fetch(`/api/sites/${p.id}`)
        .then(r => r.json())
        .then(setSite)
    })
  }, [params])

  const handleUpdate = useCallback(async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!site) return
    setLoading(true)
    const fd = new FormData(e.currentTarget)
    const res = await fetch(`/api/sites/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: fd.get('name'),
        url: fd.get('url'),
        site_key: fd.get('site_key'),
        tag_host: fd.get('tag_host'),
      }),
    })
    const updated = await res.json()
    setSite(updated)
    setEditing(false)
    setLoading(false)
  }, [site, id])

  const handleDelete = useCallback(async () => {
    if (!confirm(`Delete ${site?.name}? This cannot be undone.`)) return
    await fetch(`/api/sites/${id}`, { method: 'DELETE' })
    router.push('/')
  }, [site, id, router])

  if (!site) {
    return <div className="text-gray-400 py-16 text-center">Loading…</div>
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <a href="/" className="text-xs text-gray-400 hover:text-black">← All Sites</a>
          <h1 className="text-2xl font-bold mt-1">{site.name}</h1>
          <a href={site.url} target="_blank" rel="noopener noreferrer"
            className="text-sm text-blue-600 hover:underline">
            {site.url}
          </a>
        </div>
        <HealthBadge url={site.url} siteKey={site.site_key} />
      </div>

      {/* Snippet */}
      <section>
        <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500 mb-3">Install Snippet</h2>
        <SnippetBox siteKey={site.site_key} tagHost={site.tag_host} />
      </section>

      {/* Details / Edit */}
      <section className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500">Details</h2>
          {!editing && (
            <button onClick={() => setEditing(true)} className="text-xs text-gray-500 hover:text-black">Edit</button>
          )}
        </div>
        {editing ? (
          <form onSubmit={handleUpdate} className="space-y-4">
            <EditField label="Name" name="name" defaultValue={site.name} />
            <EditField label="URL" name="url" defaultValue={site.url} />
            <EditField label="Site Key" name="site_key" defaultValue={site.site_key} mono />
            <EditField label="Tag Host" name="tag_host" defaultValue={site.tag_host} />
            <div className="flex gap-3 pt-2">
              <button type="submit" disabled={loading}
                className="px-4 py-1.5 bg-black text-white rounded text-sm font-medium disabled:opacity-50">
                {loading ? 'Saving…' : 'Save'}
              </button>
              <button type="button" onClick={() => setEditing(false)} className="text-sm text-gray-500 hover:text-black">Cancel</button>
            </div>
          </form>
        ) : (
          <dl className="space-y-3 text-sm">
            <Row label="Site Key"><code className="font-mono bg-gray-100 px-1.5 py-0.5 rounded text-xs">{site.site_key}</code></Row>
            <Row label="Tag Host"><span className="text-gray-600">{site.tag_host}</span></Row>
            <Row label="Added"><span className="text-gray-500">{new Date(site.created_at).toLocaleDateString()}</span></Row>
          </dl>
        )}
      </section>

      {/* Danger zone */}
      <section className="border border-red-200 rounded-xl p-6">
        <h2 className="text-sm font-semibold text-red-600 mb-3">Danger Zone</h2>
        <button onClick={handleDelete} className="text-sm text-red-600 hover:text-red-800 underline">
          Delete this site
        </button>
      </section>
    </div>
  )
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4">
      <dt className="text-gray-400 w-24 shrink-0">{label}</dt>
      <dd>{children}</dd>
    </div>
  )
}

function EditField({ label, name, defaultValue, mono }: { label: string; name: string; defaultValue: string; mono?: boolean }) {
  return (
    <div>
      <label className="block text-xs font-medium text-gray-500 mb-1">{label}</label>
      <input name={name} defaultValue={defaultValue}
        className={`w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-black ${mono ? 'font-mono' : ''}`} />
    </div>
  )
}
