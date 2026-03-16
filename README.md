# My Oman Dashboard
![App Preview](https://imgix.cosmicjs.com/ae5f5010-2123-11f1-8814-4531d076c34a-autopilot-photo-1522071820081-009f0129c71c-1773657255814.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A modern, responsive dashboard application for managing and sharing content from your Cosmic CMS bucket. Built with Next.js 16, TypeScript, and Tailwind CSS.

## Features

- 🔗 **Shareable Dashboard Report Link** — Copy and share your dashboard report link with one click
- 📊 **Dashboard Overview** — At-a-glance content statistics and quick access cards
- 📄 **Pages Viewer** — Browse and view all CMS-managed pages with full content
- 🧱 **Content Blocks** — Visual gallery of reusable content blocks
- 🧭 **Navigation Manager** — View all navigation items with ordering and link details
- ⚙️ **Site Settings** — View and manage site-wide configuration
- 📱 **Fully Responsive** — Works beautifully on desktop, tablet, and mobile
- ♿ **Accessible** — Proper semantic HTML and ARIA labels throughout

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69b7dc593704c8f1904cd757&clone_repository=69b7ddac3704c8f1904cd78a)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a headless CMS API backend with pages, reusable content blocks, navigation menus, and site-wide settings. User instructions: I need link for my dashboard report to share"

### Code Generation Prompt

> "Build a Next.js application for a content management system called 'My Oman Dashboard'. The content is managed in Cosmic CMS with the following object types: site-settings, navigation-items, content-blocks, pages. Create a beautiful, modern, responsive design with a homepage and pages for each content type. User instructions: I need link for my dashboard report to share"

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- [Next.js 16](https://nextjs.org/) — React framework with App Router
- [TypeScript](https://www.typescriptlang.org/) — Strict type safety
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first CSS
- [Cosmic](https://www.cosmicjs.com/docs) — Headless CMS
- [@cosmicjs/sdk](https://www.npmjs.com/package/@cosmicjs/sdk) — Cosmic JavaScript SDK

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (recommended) or Node.js 18+
- A [Cosmic](https://www.cosmicjs.com) account with your bucket configured

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd my-oman-dashboard

# Install dependencies
bun install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your Cosmic credentials

# Run the development server
bun dev
```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

### Environment Variables

| Variable | Description |
|---|---|
| `COSMIC_BUCKET_SLUG` | Your Cosmic bucket slug |
| `COSMIC_READ_KEY` | Your Cosmic read key |
| `COSMIC_WRITE_KEY` | Your Cosmic write key (optional, for mutations) |

## Cosmic SDK Examples

### Fetching Objects
```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch all pages
const { objects: pages } = await cosmic.objects
  .find({ type: 'pages' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch site settings
const { object: settings } = await cosmic.objects
  .findOne({ type: 'site-settings', slug: 'site-settings' })
  .props(['id', 'title', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

This app integrates with the following Cosmic object types:

| Object Type | Description |
|---|---|
| `site-settings` | Site name, tagline, logo, footer text, dashboard report link, social links |
| `navigation-items` | Navigation labels, URLs, ordering, and new tab settings |
| `content-blocks` | Reusable content sections with headings, body, images, and CTAs |
| `pages` | Full pages with SEO descriptions, featured images, and content blocks |

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project on [Vercel](https://vercel.com)
3. Add your environment variables in the Vercel dashboard
4. Deploy!

### Netlify

1. Push your code to GitHub
2. Import the project on [Netlify](https://netlify.com)
3. Set build command to `bun run build`
4. Set publish directory to `.next`
5. Add environment variables
6. Deploy!

<!-- README_END -->