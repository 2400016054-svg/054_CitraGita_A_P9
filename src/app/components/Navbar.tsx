'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const pathname = usePathname()

  const linkClass = (path: string) => {
    const isActive =
      pathname === path || pathname.startsWith(path + '/')

    return isActive
      ? 'text-pink-700 font-semibold bg-white/80 px-4 py-2 rounded-full shadow-sm'
      : 'text-gray-700 hover:text-pink-700 px-4 py-2 rounded-full transition'
  }

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/60 border-b border-white/40">
      <div className="max-w-6xl mx-auto px-6 py-3 flex justify-center gap-4">
        <Link href="/" className={linkClass('/')}>
          Home
        </Link>

        <Link href="/blog" className={linkClass('/blog')}>
          Blog
        </Link>

        <Link href="/about" className={linkClass('/about')}>
          About
        </Link>
      </div>
    </nav>
  )
}
