import type { Viewport } from 'next'
import { Barlow_Condensed, Inter, Lora, Montserrat, Oswald, Playfair_Display, Source_Sans_3 } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './samples.css'

// Each sample site picks one heading font and one body font. preload is off so a page
// only downloads the fonts its CSS actually uses.
const oswald = Oswald({ subsets: ['latin', 'vietnamese'], weight: ['500', '600'], variable: '--f-oswald', preload: false })
const playfair = Playfair_Display({ subsets: ['latin'], weight: ['600', '700'], variable: '--f-playfair', preload: false })
const montserrat = Montserrat({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--f-montserrat', preload: false })
const barlow = Barlow_Condensed({ subsets: ['latin'], weight: ['600', '700'], variable: '--f-barlow', preload: false })
const lora = Lora({ subsets: ['latin'], weight: ['600', '700'], variable: '--f-lora', preload: false })
const inter = Inter({ subsets: ['latin'], variable: '--f-inter', preload: false })
const source = Source_Sans_3({ subsets: ['latin'], variable: '--f-source', preload: false })

const fontVars = [oswald, playfair, montserrat, barlow, lora, inter, source].map((f) => f.variable).join(' ')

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
