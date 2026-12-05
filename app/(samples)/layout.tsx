import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/next'
import './fonts.css'
import './samples.css'

// Fictional businesses: keep every sample page out of search results.
export const metadata: Metadata = { robots: { index: false, follow: true } }
export const viewport: Viewport = { themeColor: '#1A1F14' }

export default function SamplesLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
