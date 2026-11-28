import type { Metadata, Viewport } from 'next'
import { Bebas_Neue, DM_Sans, Oswald } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { site } from '@/lib/site'
import './globals.css'

const display = Bebas_Neue({ weight: '400', subsets: ['latin'], variable: '--font-display', display: 'swap' })
// Bebas Neue has no Vietnamese glyphs; Oswald fills in letters like Ẹ in names such as Hẹn Hò.
const viet = Oswald({ weight: '500', subsets: ['vietnamese'], variable: '--font-viet', display: 'swap' })
const body = DM_Sans({ subsets: ['latin'], variable: '--font-body', display: 'swap' })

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
}

export const viewport: Viewport = { themeColor: '#1A1F14' }

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: site.name,
  url: site.url,
  description: site.description,
  founder: { '@type': 'Person', name: site.owner },
  offers: { '@type': 'Offer', price: site.price, priceCurrency: 'USD', description: 'Website design, hosting and maintenance, billed monthly' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${viet.variable} ${body.variable}`}>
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
