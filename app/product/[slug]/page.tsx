import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Check } from 'lucide-react'
import { Content } from 'v0-cms/react'
import { Breadcrumbs } from '@/components/site/breadcrumbs'
import { JsonLd } from '@/components/site/json-ld'
import { ProductCard } from '@/components/site/product-card'
import { WhatsAppLink } from '@/components/site/whatsapp-link'
import { WhatsAppIcon } from '@/components/site/brand-icons'
import { getProduct, getProducts } from '@/lib/cms'
import { productSchema } from '@/lib/schema'
import { pageMetadata } from '@/lib/seo'
import { categories, productMessage } from '@/lib/site'
import { buttonStyles } from '@/lib/styles'

export const dynamicParams = false

export async function generateStaticParams() {
  const products = await getProducts()
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const product = await getProduct((await params).slug)
  if (!product) return {}
  return pageMetadata({
    title: product.data.seoTitle ?? `${product.title} in Karimnagar`,
    description: product.data.seoDescription ?? product.data.description,
    path: `/product/${product.slug}`,
    image: product.data.image,
  })
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const product = await getProduct((await params).slug)
  if (!product) notFound()
  const { data } = product
  const category = categories[data.category]
  const related = (await getProducts(data.category)).filter((p) => p.slug !== product.slug).slice(0, 3)
  const message = productMessage(product.title)

  return (
    <>
      <div className="mx-auto max-w-7xl px-4 pt-8 md:px-8">
        <Breadcrumbs items={[{ name: category.label, href: category.href }, { name: product.title, href: `/product/${product.slug}` }]} />
      </div>
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-10 md:px-8 lg:grid-cols-2 lg:gap-16 lg:py-16">
        <div className="relative aspect-square overflow-hidden rounded-3xl bg-muted lg:sticky lg:top-24 lg:self-start">
          <Image src={data.image} alt={data.imageAlt} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="flex flex-col gap-6">
          <p className="eyebrow text-primary">{data.type}</p>
          <h1 className="text-balance text-4xl font-extrabold leading-tight md:text-5xl">{product.title}</h1>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground">{data.description}</p>

          {data.sizes.length > 0 && (
            <div className="flex flex-col gap-3">
              <h2 className="font-heading text-sm font-semibold">Available sizes</h2>
              <ul className="flex flex-wrap gap-2">
                {data.sizes.map((s) => (
                  <li key={s} className="rounded-full border border-border bg-card px-4 py-2 text-sm">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {data.features.length > 0 && (
            <div className="flex flex-col gap-3">
              <h2 className="font-heading text-sm font-semibold">Key features</h2>
              <ul className="grid gap-2 sm:grid-cols-2">
                {data.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm leading-relaxed">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-col gap-3 rounded-2xl bg-card p-6">
            <WhatsAppLink message={message} placement="product-detail" item={product.slug} className={buttonStyles('primary', 'lg', 'w-full')}>
              <WhatsAppIcon className="size-5" />
              Ask about this on WhatsApp
            </WhatsAppLink>
            <p className="text-center text-xs text-muted-foreground">Ask for sizes, availability and details. Or visit our Hanamkonda showroom.</p>
          </div>

          {product.body && <Content markdown={product.body} className="prose prose-neutral max-w-none prose-headings:font-heading prose-a:text-primary" />}
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-card">
          <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
            <div className="flex items-end justify-between gap-4">
              <h2 className="text-2xl font-bold md:text-3xl">More {category.label.toLowerCase()}</h2>
              <Link href={category.href} className="text-sm font-semibold text-primary hover:underline">
                View all
              </Link>
            </div>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <li key={p.slug}>
                  <ProductCard product={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <JsonLd
        data={productSchema({ name: product.title, description: data.description, image: data.image, slug: product.slug, category: data.type, sizes: data.sizes })}
      />
    </>
  )
}
