import { getNavigationItems } from '@/lib/cosmic'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Navigation Items',
}

export default async function NavigationPage() {
  const navItems = await getNavigationItems()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">🧭 Navigation Items</h1>
        <p className="mt-1 text-gray-500">
          Manage your site&apos;s navigation menu items
        </p>
      </div>

      {navItems.length === 0 ? (
        <div className="bg-white rounded-xl border border-dashboard-border shadow-card p-12 text-center">
          <div className="text-5xl mb-4">🗺️</div>
          <h3 className="text-lg font-medium text-gray-900 mb-1">No navigation items yet</h3>
          <p className="text-gray-400 text-sm">
            Add navigation items in your Cosmic dashboard
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-dashboard-border shadow-card overflow-hidden">
          {/* Table Header */}
          <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3 bg-gray-50 border-b border-gray-200 text-xs font-semibold text-gray-500 uppercase tracking-wider">
            <div className="col-span-1">Order</div>
            <div className="col-span-3">Label</div>
            <div className="col-span-5">URL</div>
            <div className="col-span-2">New Tab</div>
            <div className="col-span-1">Action</div>
          </div>

          {/* Table Rows */}
          <ul className="divide-y divide-gray-100">
            {navItems.map((item) => {
              const label = item.metadata?.label || item.title
              const url = item.metadata?.url || '#'
              const order = item.metadata?.order !== undefined ? String(item.metadata.order) : '-'
              const openInNewTab = item.metadata?.open_in_new_tab

              let newTabValue = false
              if (typeof openInNewTab === 'boolean') {
                newTabValue = openInNewTab
              } else if (typeof openInNewTab === 'string') {
                newTabValue = openInNewTab.toLowerCase() === 'true'
              }

              return (
                <li
                  key={item.id}
                  className="px-6 py-4 hover:bg-gray-50 transition-colors"
                >
                  {/* Mobile view */}
                  <div className="md:hidden space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center justify-center w-7 h-7 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-full">
                          {order}
                        </span>
                        <span className="font-medium text-gray-900">{label}</span>
                      </div>
                      {newTabValue && (
                        <span className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full">
                          New tab
                        </span>
                      )}
                    </div>
                    <a
                      href={url}
                      target={newTabValue ? '_blank' : '_self'}
                      rel={newTabValue ? 'noopener noreferrer' : undefined}
                      className="text-sm text-brand-600 hover:underline break-all"
                    >
                      {url}
                    </a>
                  </div>

                  {/* Desktop view */}
                  <div className="hidden md:grid grid-cols-12 gap-4 items-center">
                    <div className="col-span-1">
                      <span className="inline-flex items-center justify-center w-7 h-7 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-full">
                        {order}
                      </span>
                    </div>
                    <div className="col-span-3">
                      <span className="text-sm font-medium text-gray-900">{label}</span>
                    </div>
                    <div className="col-span-5">
                      <span className="text-sm text-gray-500 truncate block">{url}</span>
                    </div>
                    <div className="col-span-2">
                      {newTabValue ? (
                        <span className="inline-flex items-center gap-1 text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full">
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                          Yes
                        </span>
                      ) : (
                        <span className="text-xs text-gray-400">No</span>
                      )}
                    </div>
                    <div className="col-span-1">
                      <a
                        href={url}
                        target={newTabValue ? '_blank' : '_self'}
                        rel={newTabValue ? 'noopener noreferrer' : undefined}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-brand-600 transition-colors"
                        title={`Visit ${label}`}
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </div>
  )
}