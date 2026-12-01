import Link from 'next/link'
import { site } from '@/lib/site'

// Shown at the top of every page of every sample site.
export default function SampleBanner({ name }: { name: string }) {
  return (
    <div className="sample-banner">
      <span>
        <strong>Sample site.</strong> {name} is a fictional business, built by {site.name} to show what your site could look like.
      </span>
      <span className="sample-banner-links">
        <Link href="/#samples">All samples</Link>
        <Link href="/contact">Get a site like this for ${site.price}/mo →</Link>
      </span>
    </div>
  )
}
