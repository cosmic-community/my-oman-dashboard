// app/pages/[slug]/page.tsx
import { getPageBySlug, getPages, getMetafieldValue } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const page = await getPageBySlug(slug)

  if (!page) {
    return { title: 'Page Not Found' }
  }

  return {
    title: page.title,
    description: page.metadata?.seo_description || '',
  }
}

export async function generateStaticParams() {
  const pages = await getPages()
  return pages.map((page) => ({ slug: page.slug }))
}

export default async function PageDetail({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const page = await getPageBySlug(slug)

  if (!page) {
    notFound()
  }

  const featuredImage = page.metadata?.featured_image
  const contentBlocks = page.metadata?.content_blocks

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500">
        <Link href="/pages" className="hover:text-brand-600 transition-colors">
          Pages
        </Link>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <span className="text-gray-900 font-medium truncate">{page.title}</span>
      </nav>

      {/* Featured Image */}
      {featuredImage && (
        <div className="rounded-xl overflow-hidden bg-gray-100">
          <img
            src={`${featuredImage.imgix_url}?w=1400&h=500&fit=crop&auto=format,compress`}
            alt={page.title}
            width={700}
            height={250}
            className="w-full h-auto object-cover max-h-80"
          />
        </div>
      )}

      {/* Page Content */}
      <div className="bg-white rounded-xl border border-dashboard-border shadow-card p-6 lg:p-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
          {page.title}
        </h1>
        {page.metadata?.seo_description && (
          <p className="text-gray-500 mb-6">{page.metadata.seo_description}</p>
        )}

        {page.metadata?.page_content && (
          <div
            className="prose prose-gray max-w-none text-gray-700 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: page.metadata.page_content }}
          />
        )}

        {page.content && !page.metadata?.page_content && (
          <div
            className="prose prose-gray max-w-none text-gray-700 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: page.content }}
          />
        )}
      </div>

      {/* Content Blocks */}
      {contentBlocks && Array.isArray(contentBlocks) && contentBlocks.length > 0 && (
        <div className="space-y-5">
          <h2 className="text-lg font-semibold text-gray-900">Content Blocks</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {contentBlocks.map((block, index) => {
              const blockType = getMetafieldValue(block.metadata?.block_type)
              return (
                <div
                  key={block.id || `block-${index}`}
                  className="bg-white rounded-xl border border-dashboard-border shadow-card p-5"
                >
                  {blockType && (
                    <span className="inline-block text-xs bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full font-medium mb-3">
                      {blockType}
                    </span>
                  )}
                  {block.metadata?.heading && (
                    <h3 className="text-base font-semibold text-gray-900 mb-2">
                      {block.metadata.heading}
                    </h3>
                  )}
                  {block.metadata?.image && (
                    <div className="rounded-lg overflow-hidden mb-3">
                      <img
                        src={`${block.metadata.image.imgix_url}?w=800&h=400&fit=crop&auto=format,compress`}
                        alt={block.metadata?.heading || 'Content block image'}
                        width={400}
                        height={200}
                        className="w-full h-auto"
                      />
                    </div>
                  )}
                  {block.metadata?.body && (
                    <div
                      className="text-sm text-gray-600 leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: block.metadata.body }}
                    />
                  )}
                  {block.metadata?.button_label && block.metadata?.button_url && (
                    <a
                      href={block.metadata.button_url}
                      className="inline-flex items-center gap-1 mt-3 text-sm text-brand-600 hover:text-brand-700 font-medium"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {block.metadata.button_label}
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Back link */}
      <Link
        href="/pages"
        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-brand-600 transition-colors"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to all pages
      </Link>
    </div>
  )
}