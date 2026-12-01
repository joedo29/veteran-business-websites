import type { Metadata } from 'next'
import SampleBanner from '@/components/samples/SampleBanner'

export const metadata: Metadata = { title: 'Bloom & Brass | Florist in Columbus, GA (sample site)' }

export default function FloristLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SampleBanner name="Bloom & Brass" />
      {children}
    </>
  )
}
