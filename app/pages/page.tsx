import { getPages } from '@/lib/cosmic'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pages',
}

export default async function PagesPage() {
  const pages = await getPages()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">📄 Pages</h1>
        <p className="mt-1 text-gray-500">
          Browse and manage all pages in your CMS
        </p>
      </div>

      {pages.length === 0 ? (
        <div className="bg-white rounded-xl border border-dashboard-border shadow-card p-12 text-center">
          <div className="text-5xl mb-4">📝</div>
          <h3 className="text-lg font-medium text-gray-900 mb-1">No pages yet</h3>
          <p className="text-gray-400 text-sm">
            Create your first page in the Cosmic dashboard
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {pages.map((page) => {
            const featuredImage = page.metadata?.featured_image

            return (
              <Link
                key={page.id}
                href={`/pages/${page.slug}`}
                className="group bg-white rounded-xl border border-dashboard-border shadow-card hover:shadow-card-hover transition-all duration-200 overflow-hidden"
              >
                {featuredImage ? (
                  <div className="aspect-video bg-gray-100 overflow-hidden">
                    <img
                      src={`${featuredImage.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
                      alt={page.title}
                      width={400}
                      height={225}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ) : (
                  <div className="aspect-video bg-gradient-to-br from-brand-50 to-brand-100 flex items-center justify-center">
                    <span className="text-4xl">📄</span>
                  </div>
                )}
                <div className="p-5">
                  <h3 className="text-base font-semibold text-gray-900 group-hover:text-brand-600 transition-colors">
                    {page.title}
                  </h3>
                  {page.metadata?.seo_description && (
                    <p className="mt-1.5 text-sm text-gray-500 line-clamp-2">
                      {page.metadata.seo_description}
                    </p>
                  )}
                  <div className="mt-3 flex items-center gap-1 text-xs text-brand-600 font-medium">
                    View page
                    <svg className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}