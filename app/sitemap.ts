import type { MetadataRoute } from 'next'
import { origin } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  return [{url:origin + '/'}]
}
