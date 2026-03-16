import { getSiteSettings, getMetafieldValue } from '@/lib/cosmic'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Site Settings',
}

export default async function SettingsPage() {
  const settings = await getSiteSettings()

  if (!settings) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">⚙️ Site Settings</h1>
          <p className="mt-1 text-gray-500">View your site-wide configuration</p>
        </div>
        <div className="bg-white rounded-xl border border-dashboard-border shadow-card p-12 text-center">
          <div className="text-5xl mb-4">⚙️</div>
          <h3 className="text-lg font-medium text-gray-900 mb-1">No settings found</h3>
          <p className="text-gray-400 text-sm">
            Create site settings in your Cosmic dashboard
          </p>
        </div>
      </div>
    )
  }

  const {
    site_name,
    tagline,
    logo,
    footer_text,
    dashboard_report_link,
    social_links,
  } = settings.metadata

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">⚙️ Site Settings</h1>
        <p className="mt-1 text-gray-500">View your site-wide configuration</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* General Settings */}
        <div className="bg-white rounded-xl border border-dashboard-border shadow-card p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">General</h2>
          <dl className="space-y-4">
            <div>
              <dt className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                Site Name
              </dt>
              <dd className="mt-1 text-sm text-gray-900 font-medium">
                {site_name || '—'}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                Tagline
              </dt>
              <dd className="mt-1 text-sm text-gray-600">
                {tagline || '—'}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                Footer Text
              </dt>
              <dd className="mt-1 text-sm text-gray-600">
                {footer_text || '—'}
              </dd>
            </div>
          </dl>
        </div>

        {/* Logo */}
        <div className="bg-white rounded-xl border border-dashboard-border shadow-card p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Logo</h2>
          {logo ? (
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 bg-gray-50 rounded-lg border border-gray-200 flex items-center justify-center overflow-hidden">
                <img
                  src={`${logo.imgix_url}?w=160&h=160&fit=contain&auto=format,compress`}
                  alt="Site logo"
                  width={80}
                  height={80}
                  className="max-w-full max-h-full object-contain"
                />
              </div>
              <div>
                <p className="text-sm text-gray-900 font-medium">Logo uploaded</p>
                <p className="text-xs text-gray-400 mt-0.5 break-all max-w-xs">
                  {logo.imgix_url}
                </p>
              </div>
            </div>
          ) : (
            <div className="text-center py-6 bg-gray-50 rounded-lg">
              <span className="text-3xl mb-2 block">🖼️</span>
              <p className="text-sm text-gray-400">No logo uploaded</p>
            </div>
          )}
        </div>

        {/* Dashboard Report Link */}
        <div className="bg-white rounded-xl border border-dashboard-border shadow-card p-6 lg:col-span-2">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            🔗 Dashboard Report Link
          </h2>
          {dashboard_report_link ? (
            <div className="bg-brand-50 border border-brand-200 rounded-lg p-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-brand-900 mb-0.5">
                    Shareable Report Link
                  </p>
                  <p className="text-sm text-brand-700 break-all">
                    {dashboard_report_link}
                  </p>
                </div>
                <a
                  href={dashboard_report_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-brand-600 text-white text-sm font-medium rounded-lg hover:bg-brand-700 transition-colors flex-shrink-0"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Open Report
                </a>
              </div>
            </div>
          ) : (
            <div className="text-center py-6 bg-gray-50 rounded-lg">
              <span className="text-3xl mb-2 block">🔗</span>
              <p className="text-sm text-gray-400">
                No dashboard report link configured
              </p>
              <p className="text-xs text-gray-300 mt-1">
                Add a link in your Cosmic Site Settings to share your dashboard report
              </p>
            </div>
          )}
        </div>

        {/* Social Links */}
        {social_links && Array.isArray(social_links) && social_links.length > 0 && (
          <div className="bg-white rounded-xl border border-dashboard-border shadow-card p-6 lg:col-span-2">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Social Links</h2>
            <div className="flex flex-wrap gap-3">
              {social_links.map((link, index) => {
                const url = typeof link === 'string' ? link : link?.url
                const platform = typeof link === 'string' ? `Link ${index + 1}` : (link?.platform || `Link ${index + 1}`)

                if (!url) return null

                return (
                  <a
                    key={index}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors text-sm text-gray-700"
                  >
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    {platform}
                  </a>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}