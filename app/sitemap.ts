import type { MetadataRoute } from 'next'
import { homepageLastModified, origin } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  return [{url:origin + '/', lastModified:homepageLastModified}]
}
