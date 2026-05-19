'use client'

import { useState, useCallback } from 'react'

type HealthStatus = 'idle' | 'checking' | 'installed' | 'not-found' | 'error'

export function HealthBadge({ url, siteKey }: { url: string; siteKey: string }) {
  const [status, setStatus] = useState<HealthStatus>('idle')
  const [detail, setDetail] = useState<string>('')

  const check = useCallback(async () => {
    setStatus('checking')
    try {
      const res = await fetch('/api/health-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url, site_key: siteKey }),
      })
      const data = await res.json()
      setStatus(data.status)
      if (data.status === 'installed') {
        setDetail(data.keyMatch ? '' : '⚠ key mismatch')
      } else if (data.status === 'error') {
        setDetail(data.message ?? '')
      } else {
        setDetail('')
      }
    } catch {
      setStatus('error')
      setDetail('Network error')
    }
  }, [url, siteKey])

  const badge: Record<HealthStatus, { label: string; cls: string }> = {
    idle:      { label: 'Check',    cls: 'bg-gray-100 text-gray-600 hover:bg-gray-200' },
    checking:  { label: '…',        cls: 'bg-gray-100 text-gray-400 cursor-default' },
    installed: { label: '✓ Live',   cls: 'bg-green-100 text-green-700' },
    'not-found': { label: '✗ Missing', cls: 'bg-red-100 text-red-700' },
    error:     { label: '! Error',  cls: 'bg-yellow-100 text-yellow-700' },
  }

  const { label, cls } = badge[status]

  return (
    <span className="inline-flex items-center gap-1">
      <button
        onClick={status === 'checking' ? undefined : check}
        className={`text-xs px-2 py-0.5 rounded font-medium transition ${cls}`}
      >
        {label}
      </button>
      {detail && <span className="text-xs text-gray-400">{detail}</span>}
    </span>
  )
}
