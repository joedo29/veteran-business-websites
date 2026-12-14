import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { site } from '@/lib/site'
import { cities, state } from '@/lib/cities'
import './fonts.css'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Websites for Veteran-Owned Businesses`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: {
    title: `${site.name} | Websites for Veteran-Owned Businesses`,
    description: site.tagline,
    url: site.url,
    siteName: site.name,
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: `${site.name} | Websites for Veteran-Owned Businesses`, description: site.tagline },
}

export const viewport: Viewport = { themeColor: '#1A1F14' }

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: site.name,
  url: site.url,
  telephone: '+1-425-449-3635',
  description: site.description,
  founder: { '@type': 'Person', name: site.owner },
  sameAs: [site.googleProfileUrl, site.soldierToMillionaire],
  priceRange: `$${site.price}/month`,
  areaServed: [
    { '@type': 'State', name: state.name },
    ...cities.map((c) => ({ '@type': 'City', name: `${c.name}, ${state.name}` })),
    { '@type': 'Country', name: 'United States' },
  ],
  offers: { '@type': 'Offer', price: site.price, priceCurrency: 'USD', description: 'Website design, hosting and maintenance, billed monthly' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <Analytics />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  )
}
