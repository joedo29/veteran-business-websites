import type { MetadataRoute } from 'next'
import { site } from '@/lib/site'
import { cities } from '@/lib/cities'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/about', '/contact', '/service-area', '/apps', ...cities.map((c) => `/web-design/${c.slug}`), '/privacy']
  // No lastModified: it would only be the build time, which tells Google nothing about real changes.
  return pages.map((p) => ({ url: `${site.url}${p}` }))
}
