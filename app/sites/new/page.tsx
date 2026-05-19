'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function NewSitePage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const fd = new FormData(e.currentTarget)
    const payload = {
      name: fd.get('name') as string,
      url: fd.get('url') as string,
      site_key: fd.get('site_key') as string,
      tag_host: (fd.get('tag_host') as string) || 'https://vibe-tag.vercel.app',
    }

    try {
      const res = await fetch('/api/sites', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error(await res.text())
      const site = await res.json()
      router.push(`/sites/${site.id}`)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
      setLoading(false)
    }
  }

  return (
    <div className="max-w-lg">
      <h1 className="text-2xl font-bold mb-6">Add a Site</h1>
      <form onSubmit={handleSubmit} className="space-y-5 bg-white rounded-xl border border-gray-200 p-6">
        <Field label="Site Name" name="name" placeholder="FrankenStore" required />
        <Field label="Site URL" name="url" type="url" placeholder="https://frankensite.vercel.app" required />
        <Field
          label="VibeTag Site Key"
          name="site_key"
          placeholder="frankenstore"
          required
          hint="The value of the ?site= parameter in your tag script"
        />
        <Field
          label="Tag Host"
          name="tag_host"
          type="url"
          placeholder="https://vibe-tag.vercel.app"
          hint="Leave blank to use the default"
        />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={loading}
            className="px-5 py-2 bg-black text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition disabled:opacity-50"
          >
            {loading ? 'Adding…' : 'Add Site'}
          </button>
          <a href="/" className="px-5 py-2 text-sm text-gray-500 hover:text-black transition">Cancel</a>
        </div>
      </form>
    </div>
  )
}

function Field({
  label, name, type = 'text', placeholder, required, hint,
}: {
  label: string; name: string; type?: string; placeholder?: string; required?: boolean; hint?: string
}) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1.5" htmlFor={name}>
        {label}{required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-black"
      />
      {hint && <p className="text-xs text-gray-400 mt-1">{hint}</p>}
    </div>
  )
}
