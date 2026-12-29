import type { MetadataRoute } from 'next'
import { getPosts, getProducts } from '@/lib/cms'
import { locationPages } from '@/lib/locations'
import { absoluteUrl } from '@/lib/site'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, posts] = await Promise.all([getProducts(), getPosts()])
  const staticPages = ['/', '/about', '/mattresses', '/beds', '/sofas', '/accessories', '/blog', '/contact'].map((p) => ({
    url: absoluteUrl(p),
    changeFrequency: 'weekly' as const,
    priority: p === '/' ? 1 : 0.8,
  }))
  return [
    ...staticPages,
    ...locationPages.map((l) => ({ url: absoluteUrl(`/${l.slug}`), changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...products.map((p) => ({ url: absoluteUrl(`/product/${p.slug}`), changeFrequency: 'monthly' as const, priority: 0.6 })),
    ...posts.map((p) => ({ url: absoluteUrl(`/blog/${p.slug}`), lastModified: p.data.date, changeFrequency: 'yearly' as const, priority: 0.5 })),
  ]
}
