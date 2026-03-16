import type { Metadata } from 'next'
import { getSiteSettings } from '@/lib/cosmic'
import Sidebar from '@/components/Sidebar'
import CosmicBadge from '@/components/CosmicBadge'
import './globals.css'

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()
  const siteName = settings?.metadata?.site_name || 'My Oman Dashboard'
  const tagline = settings?.metadata?.tagline || 'Content Management Dashboard'

  return {
    title: {
      default: siteName,
      template: `%s | ${siteName}`,
    },
    description: tagline,
  }
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const settings = await getSiteSettings()
  const bucketSlug = process.env.COSMIC_BUCKET_SLUG as string

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link
          rel="icon"
          href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🇴🇲</text></svg>"
        />
        <script src="/dashboard-console-capture.js" />
      </head>
      <body className="font-sans bg-dashboard-bg text-gray-900 antialiased">
        <div className="flex min-h-screen">
          <Sidebar settings={settings} />
          <main className="flex-1 lg:ml-64">
            <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
              {children}
            </div>
          </main>
        </div>
        <CosmicBadge bucketSlug={bucketSlug} />
      </body>
    </html>
  )
}