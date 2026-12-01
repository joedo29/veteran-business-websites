import type { Metadata, Viewport } from 'next'
import {
  Barlow_Condensed, Cormorant_Garamond, Inter, JetBrains_Mono, Libre_Baskerville, Lora, Montserrat,
  Nunito, Oswald, Playfair_Display, Source_Sans_3, Space_Grotesk,
} from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './samples.css'

// Each sample site uses its own fonts through these CSS variables. preload is off so a
// page only downloads the fonts its stylesheet actually uses.
const oswald = Oswald({ subsets: ['latin'], preload: false, display: 'swap', weight: ['500', '600', '700'], variable: '--f-oswald' })
const playfair = Playfair_Display({ subsets: ['latin'], preload: false, display: 'swap', weight: ['500', '600', '700'], style: ['normal', 'italic'], variable: '--f-playfair' })
const montserrat = Montserrat({ subsets: ['latin'], preload: false, display: 'swap', weight: ['500', '600', '700', '800'], variable: '--f-montserrat' })
const barlow = Barlow_Condensed({ subsets: ['latin'], preload: false, display: 'swap', weight: ['500', '600', '700'], variable: '--f-barlow' })
const lora = Lora({ subsets: ['latin'], preload: false, display: 'swap', weight: ['500', '600', '700'], style: ['normal', 'italic'], variable: '--f-lora' })
const inter = Inter({ subsets: ['latin'], preload: false, display: 'swap', variable: '--f-inter' })
const source = Source_Sans_3({ subsets: ['latin'], preload: false, display: 'swap', variable: '--f-source' })
const grotesk = Space_Grotesk({ subsets: ['latin'], preload: false, display: 'swap', weight: ['400', '500', '700'], variable: '--f-grotesk' })
const mono = JetBrains_Mono({ subsets: ['latin'], preload: false, display: 'swap', weight: ['400', '600', '700'], variable: '--f-mono' })
const nunito = Nunito({ subsets: ['latin'], preload: false, display: 'swap', weight: ['400', '600', '700', '800', '900'], variable: '--f-nunito' })
const cormorant = Cormorant_Garamond({ subsets: ['latin'], preload: false, display: 'swap', weight: ['500', '600', '700'], style: ['normal', 'italic'], variable: '--f-cormorant' })
const baskerville = Libre_Baskerville({ subsets: ['latin'], preload: false, display: 'swap', weight: ['400', '700'], style: ['normal', 'italic'], variable: '--f-baskerville' })

const fontVars = [oswald, playfair, montserrat, barlow, lora, inter, source, grotesk, mono, nunito, cormorant, baskerville]
  .map((f) => f.variable)
  .join(' ')

// Fictional businesses: keep every sample page out of search results.
export const metadata: Metadata = { robots: { index: false, follow: true } }
export const viewport: Viewport = { themeColor: '#1A1F14' }

export default function SamplesLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontVars}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
