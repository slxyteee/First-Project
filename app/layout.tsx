import type { Metadata } from 'next'
import './globals.css'
import Navigation from '@/components/Navigation'
import CustomCursor from '@/components/CustomCursor'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: {
    default: 'OBSIDIAN ATELIER — Architecture Beyond Legacy',
    template: '%s | OBSIDIAN ATELIER',
  },
  description:
    'Obsidian Atelier designs private islands, billionaire residences, luxury resorts, and iconic landmarks for the world\'s most discerning clients. Architecture beyond legacy.',
  keywords: [
    'luxury architecture',
    'ultra high net worth',
    'private island design',
    'billionaire residences',
    'luxury resort architecture',
    'bespoke architectural design',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Obsidian Atelier',
    title: 'OBSIDIAN ATELIER — Architecture Beyond Legacy',
    description:
      'Designing the extraordinary. Architecture for those who demand the absolute pinnacle of human achievement.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'OBSIDIAN ATELIER — Architecture Beyond Legacy',
    description: 'Architecture beyond legacy. Designing the extraordinary.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-obsidian text-ivory antialiased overflow-x-hidden">
        <CustomCursor />
        <Navigation />
        <main className="relative">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
