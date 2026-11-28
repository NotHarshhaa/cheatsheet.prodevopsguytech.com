import type { MetadataRoute } from 'next'
import { source } from '@/lib/source'
import { site } from '@/lib/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/` },
    { url: `${site.url}/getting-started` },
    { url: `${site.url}/contribute` },
    { url: `${site.url}/about` },
    ...source.getPages().map((page) => ({ url: `${site.url}${page.url}` })),
  ]
}
