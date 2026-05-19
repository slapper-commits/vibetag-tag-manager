import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import './globals.css'
import Link from 'next/link'

const geist = Geist({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'VibeTag Manager',
  description: 'Manage VibeTag tag snippets across all your sites',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geist.className} bg-gray-50 min-h-screen`}>
        <header className="bg-black text-white px-6 py-4 flex items-center justify-between">
          <Link href="/" className="font-bold text-lg tracking-tight">VibeTag Manager</Link>
          <Link
            href="/sites/new"
            className="text-sm px-4 py-1.5 bg-white text-black rounded font-medium hover:bg-gray-100 transition"
          >
            + Add Site
          </Link>
        </header>
        <main className="max-w-5xl mx-auto px-6 py-8">{children}</main>
      </body>
    </html>
  )
}
