import { createCms } from 'v0-cms'
import config from '@/v0-cms.config'
import type { CategoryKey } from '@/lib/site'

export const cms = createCms({ config })

export type ProductEntry = Awaited<ReturnType<typeof getProducts>>[number]
export type PostEntry = Awaited<ReturnType<typeof getPosts>>[number]

export async function getProducts(category?: CategoryKey) {
  const all = await cms.getEntries('products')
  return all
    .filter((p) => p.data.status === 'published')
    .filter((p) => (category ? p.data.category === category : true))
    .sort((a, b) => a.data.order - b.data.order)
}

export async function getProduct(slug: string) {
  const product = await cms.getEntry('products', slug)
  if (!product || product.data.status !== 'published') return null
  return product
}

export async function getPosts(limit?: number) {
  const all = await cms.getEntries('blog')
  const published = all
    .filter((p) => p.data.status === 'published')
    .sort((a, b) => (b.data.date ?? '').localeCompare(a.data.date ?? ''))
  return typeof limit === 'number' ? published.slice(0, limit) : published
}

export async function getPost(slug: string) {
  const post = await cms.getEntry('blog', slug)
  if (!post || post.data.status !== 'published') return null
  return post
}

export async function getTestimonials() {
  const all = await cms.getEntries('testimonials')
  return all.filter((t) => t.data.status === 'published')
}

export async function getInstagramPosts() {
  const all = await cms.getEntries('instagram')
  return all.sort((a, b) => a.data.order - b.data.order)
}

export async function getProductsBySlugs(slugs: string[]) {
  const all = await getProducts()
  return slugs.map((s) => all.find((p) => p.slug === s)).filter((p): p is ProductEntry => Boolean(p))
}
