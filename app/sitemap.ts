import type { MetadataRoute } from 'next'
import { origin } from '@/lib/seo'
import { projects } from '@/lib/projects'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {url:origin + '/'},
    ...projects.map(({slug})=>({url:origin + '/work/' + slug})),
  ]
}
