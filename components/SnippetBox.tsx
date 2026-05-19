'use client'

import { useState } from 'react'

const ANTI_FLICKER = `(function(){var s=document.createElement('style');s.id='vt-antiflicker';s.textContent='body{opacity:0!important}';document.documentElement.appendChild(s);window.__vtAntiFlicker=function(){s.remove();window.__vtAntiFlicker=null};setTimeout(window.__vtAntiFlicker,3000)})()`

export function SnippetBox({ siteKey, tagHost }: { siteKey: string; tagHost: string }) {
  const [copied, setCopied] = useState(false)

  const snippet = `<!-- VibeTag: paste into <head> before other scripts -->
<script>${ANTI_FLICKER}</script>
<script src="${tagHost}/tag.js?site=${siteKey}" defer></script>`

  async function copy() {
    await navigator.clipboard.writeText(snippet)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="rounded-lg border border-gray-200 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 bg-gray-50 border-b border-gray-200">
        <span className="text-xs font-mono text-gray-500">HTML snippet — paste into &lt;head&gt;</span>
        <button
          onClick={copy}
          className="text-xs px-3 py-1 rounded bg-black text-white hover:bg-gray-800 transition"
        >
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <pre className="p-4 text-xs font-mono text-gray-800 bg-white overflow-x-auto whitespace-pre-wrap break-all">
        {snippet}
      </pre>
    </div>
  )
}
