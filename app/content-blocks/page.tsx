import { getContentBlocks, getMetafieldValue } from '@/lib/cosmic'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Content Blocks',
}

export default async function ContentBlocksPage() {
  const blocks = await getContentBlocks()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">🧱 Content Blocks</h1>
        <p className="mt-1 text-gray-500">
          Reusable content sections across your site
        </p>
      </div>

      {blocks.length === 0 ? (
        <div className="bg-white rounded-xl border border-dashboard-border shadow-card p-12 text-center">
          <div className="text-5xl mb-4">🧩</div>
          <h3 className="text-lg font-medium text-gray-900 mb-1">No content blocks yet</h3>
          <p className="text-gray-400 text-sm">
            Create content blocks in your Cosmic dashboard
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {blocks.map((block) => {
            const blockType = getMetafieldValue(block.metadata?.block_type)
            const hasImage = Boolean(block.metadata?.image)

            return (
              <div
                key={block.id}
                className="bg-white rounded-xl border border-dashboard-border shadow-card hover:shadow-card-hover transition-all duration-200 overflow-hidden flex flex-col"
              >
                {hasImage && block.metadata?.image ? (
                  <div className="aspect-video bg-gray-100 overflow-hidden">
                    <img
                      src={`${block.metadata.image.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
                      alt={block.metadata?.heading || block.title}
                      width={400}
                      height={225}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="aspect-video bg-gradient-to-br from-amber-50 to-orange-100 flex items-center justify-center">
                    <span className="text-4xl">🧱</span>
                  </div>
                )}

                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="text-base font-semibold text-gray-900">
                      {block.metadata?.heading || block.title}
                    </h3>
                  </div>

                  {blockType && (
                    <span className="inline-block self-start text-xs bg-amber-50 text-amber-700 px-2.5 py-0.5 rounded-full font-medium mb-3">
                      {blockType}
                    </span>
                  )}

                  {block.metadata?.body && (
                    <div
                      className="text-sm text-gray-500 line-clamp-3 mb-3 flex-1"
                      dangerouslySetInnerHTML={{ __html: block.metadata.body }}
                    />
                  )}

                  {block.metadata?.button_label && block.metadata?.button_url && (
                    <a
                      href={block.metadata.button_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-brand-600 hover:text-brand-700 font-medium mt-auto"
                    >
                      {block.metadata.button_label}
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}