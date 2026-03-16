import {
  getSiteSettings,
  getDashboardStats,
  getPages,
  getContentBlocks,
  getNavigationItems,
} from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'
import DashboardCard from '@/components/DashboardCard'
import ShareLinkBanner from '@/components/ShareLinkBanner'
import Link from 'next/link'

export default async function HomePage() {
  const [settings, stats, pages, blocks, navItems] = await Promise.all([
    getSiteSettings(),
    getDashboardStats(),
    getPages(),
    getContentBlocks(),
    getNavigationItems(),
  ])

  const siteName = settings?.metadata?.site_name || 'My Oman Dashboard'
  const tagline = settings?.metadata?.tagline || 'Your content management hub'
  const reportLink = settings?.metadata?.dashboard_report_link || ''

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">{siteName}</h1>
        <p className="mt-1 text-gray-500 text-lg">{tagline}</p>
      </div>

      {/* Share Dashboard Report Link Banner */}
      <ShareLinkBanner reportLink={reportLink} />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <DashboardCard
          title="Pages"
          count={stats.pages}
          icon="📄"
          href="/pages"
          color="blue"
        />
        <DashboardCard
          title="Content Blocks"
          count={stats.contentBlocks}
          icon="🧱"
          href="/content-blocks"
          color="amber"
        />
        <DashboardCard
          title="Navigation Items"
          count={stats.navigationItems}
          icon="🧭"
          href="/navigation"
          color="emerald"
        />
        <DashboardCard
          title="Site Settings"
          count={1}
          icon="⚙️"
          href="/settings"
          color="purple"
        />
      </div>

      {/* Recent Content Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Pages */}
        <div className="bg-white rounded-xl border border-dashboard-border shadow-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Recent Pages</h2>
            <Link
              href="/pages"
              className="text-sm text-brand-600 hover:text-brand-700 font-medium"
            >
              View all →
            </Link>
          </div>
          {pages.length === 0 ? (
            <p className="text-gray-400 text-sm py-4 text-center">No pages yet</p>
          ) : (
            <ul className="divide-y divide-gray-100">
              {pages.slice(0, 5).map((page) => (
                <li key={page.id}>
                  <Link
                    href={`/pages/${page.slug}`}
                    className="flex items-center gap-3 py-3 hover:bg-gray-50 -mx-2 px-2 rounded-lg transition-colors"
                  >
                    <span className="text-xl">📄</span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {page.title}
                      </p>
                      <p className="text-xs text-gray-400 truncate">
                        {page.metadata?.seo_description || 'No description'}
                      </p>
                    </div>
                    <svg
                      className="w-4 h-4 text-gray-300 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Content Blocks */}
        <div className="bg-white rounded-xl border border-dashboard-border shadow-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Content Blocks</h2>
            <Link
              href="/content-blocks"
              className="text-sm text-brand-600 hover:text-brand-700 font-medium"
            >
              View all →
            </Link>
          </div>
          {blocks.length === 0 ? (
            <p className="text-gray-400 text-sm py-4 text-center">No content blocks yet</p>
          ) : (
            <ul className="divide-y divide-gray-100">
              {blocks.slice(0, 5).map((block) => {
                const blockType = getMetafieldValue(block.metadata?.block_type)
                return (
                  <li key={block.id} className="py-3">
                    <div className="flex items-center gap-3">
                      <span className="text-xl">🧱</span>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {block.metadata?.heading || block.title}
                        </p>
                        {blockType && (
                          <span className="inline-block mt-1 text-xs bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full font-medium">
                            {blockType}
                          </span>
                        )}
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </div>

      {/* Navigation Items */}
      {navItems.length > 0 && (
        <div className="bg-white rounded-xl border border-dashboard-border shadow-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Navigation Menu</h2>
            <Link
              href="/navigation"
              className="text-sm text-brand-600 hover:text-brand-700 font-medium"
            >
              Manage →
            </Link>
          </div>
          <div className="flex flex-wrap gap-2">
            {navItems.map((item) => (
              <span
                key={item.id}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-full text-sm text-gray-700"
              >
                <span className="text-xs">🔗</span>
                {item.metadata?.label || item.title}
                {item.metadata?.order !== undefined && (
                  <span className="text-xs text-gray-400 ml-1">
                    #{String(item.metadata.order)}
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}