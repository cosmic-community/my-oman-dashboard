'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { SiteSettings } from '@/types'

interface SidebarProps {
  settings: SiteSettings | null
}

const navLinks = [
  { href: '/', label: 'Dashboard', icon: '📊' },
  { href: '/pages', label: 'Pages', icon: '📄' },
  { href: '/content-blocks', label: 'Content Blocks', icon: '🧱' },
  { href: '/navigation', label: 'Navigation', icon: '🧭' },
  { href: '/settings', label: 'Settings', icon: '⚙️' },
]

export default function Sidebar({ settings }: SidebarProps) {
  const pathname = usePathname()
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const siteName = settings?.metadata?.site_name || 'My Oman Dashboard'
  const logo = settings?.metadata?.logo

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={() => setIsMobileOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-40 p-2 bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-50 transition-colors"
        aria-label="Open menu"
      >
        <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black/30 backdrop-blur-sm"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-50 h-full w-64 bg-dashboard-sidebar
          transform transition-transform duration-300 ease-in-out
          lg:translate-x-0
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}
          dashboard-scrollbar overflow-y-auto
        `}
      >
        {/* Close on mobile */}
        <button
          onClick={() => setIsMobileOpen(false)}
          className="lg:hidden absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
          aria-label="Close menu"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Logo / Brand */}
        <div className="p-6 pb-4">
          <Link
            href="/"
            className="flex items-center gap-3"
            onClick={() => setIsMobileOpen(false)}
          >
            {logo ? (
              <img
                src={`${logo.imgix_url}?w=80&h=80&fit=contain&auto=format,compress`}
                alt={siteName}
                width={36}
                height={36}
                className="w-9 h-9 rounded-lg bg-white/10 p-0.5"
              />
            ) : (
              <span className="text-2xl">🇴🇲</span>
            )}
            <div>
              <h2 className="text-white font-bold text-sm leading-tight truncate max-w-[160px]">
                {siteName}
              </h2>
              <p className="text-gray-400 text-xs mt-0.5">Dashboard</p>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="px-3 pb-6">
          <ul className="space-y-0.5">
            {navLinks.map((link) => {
              const isActive =
                link.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(link.href)

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setIsMobileOpen(false)}
                    className={`
                      flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                      ${
                        isActive
                          ? 'bg-dashboard-sidebar-active text-white'
                          : 'text-gray-400 hover:text-white hover:bg-dashboard-sidebar-hover'
                      }
                    `}
                  >
                    <span className="text-base">{link.icon}</span>
                    {link.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Footer */}
        <div className="mt-auto px-6 py-4 border-t border-white/10">
          <p className="text-xs text-gray-500">
            Powered by{' '}
            <a
              href="https://www.cosmicjs.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
            >
              Cosmic
            </a>
          </p>
        </div>
      </aside>
    </>
  )
}