import type { MetadataRoute } from 'next'
import { site } from '@/lib/site'
import { cities } from '@/lib/cities'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/about', '/contact', '/service-area', ...cities.map((c) => `/web-design/${c.slug}`), '/privacy']
  return pages.map((p) => ({ url: `${site.url}${p}`, lastModified: new Date() }))
}
