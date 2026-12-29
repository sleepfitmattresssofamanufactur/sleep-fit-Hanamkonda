import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Breadcrumbs } from '@/components/site/breadcrumbs'
import { FaqList, WhatsAppCta } from '@/components/site/blocks'
import { BlogCard } from '@/components/site/blog-card'
import { JsonLd } from '@/components/site/json-ld'
import { ProductCard } from '@/components/site/product-card'
import { GoldLine } from '@/components/site/reveal'
import { WhatsAppLink } from '@/components/site/whatsapp-link'
import { WhatsAppIcon } from '@/components/site/brand-icons'
import { getPosts, getProducts } from '@/lib/cms'
import { getLocationPage, locationPages } from '@/lib/locations'
import { faqSchema } from '@/lib/schema'
import { pageMetadata } from '@/lib/seo'
import { categories } from '@/lib/site'
import { buttonStyles } from '@/lib/styles'

export const dynamicParams = false

export function generateStaticParams() {
  return locationPages.map((l) => ({ location: l.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ location: string }> }) {
  const page = getLocationPage((await params).location)
  if (!page) return {}
  return pageMetadata({ title: page.metaTitle, description: page.metaDescription, path: `/${page.slug}`, image: page.image, absoluteTitle: true })
}

export default async function LocationPage({ params }: { params: Promise<{ location: string }> }) {
  const page = getLocationPage((await params).location)
  if (!page) notFound()
  const category = categories[page.category]
  const [products, posts] = await Promise.all([getProducts(page.category), getPosts()])
  const shown = (page.productFilter ? products.filter((p) => p.data.collections.includes(page.productFilter!)) : products).slice(0, 3)
  const related = posts.filter((p) => page.relatedPosts.includes(p.slug))
  const others = locationPages.filter((l) => l.slug !== page.slug)

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-10 md:px-8 md:py-16">
        <Breadcrumbs items={[{ name: category.label, href: category.href }, { name: page.navLabel, href: `/${page.slug}` }]} />
        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="flex flex-col gap-6">
            <p className="eyebrow flex items-center gap-3 text-primary">
              <GoldLine className="w-8" />
              {page.eyebrow}
            </p>
            <h1 className="text-balance text-4xl font-extrabold leading-tight md:text-5xl">{page.h1}</h1>
            {page.intro.map((p) => (
              <p key={p.slice(0, 24)} className="text-pretty leading-relaxed text-muted-foreground">
                {p}
              </p>
            ))}
            <div className="flex flex-wrap gap-3 pt-2">
              <WhatsAppLink message={page.message} placement="location-hero" item={page.slug} className={buttonStyles('primary', 'lg')}>
                <WhatsAppIcon className="size-5" />
                Ask on WhatsApp
              </WhatsAppLink>
              <Link href={category.href} className={buttonStyles('outline', 'lg')}>
                View all {category.label.toLowerCase()}
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-muted">
            <Image src={page.image} alt={page.imageAlt} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-card">
        <ul className="mx-auto grid max-w-7xl gap-8 px-4 py-14 md:grid-cols-3 md:px-8">
          {page.highlights.map((h) => (
            <li key={h.title} className="flex flex-col gap-2 border-t-2 border-gold pt-5">
              <h2 className="text-lg font-bold">{h.title}</h2>
              <p className="leading-relaxed text-muted-foreground">{h.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {shown.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-16 md:px-8">
          <h2 className="text-2xl font-bold md:text-3xl">Popular choices</h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((p) => (
              <li key={p.slug}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mx-auto grid max-w-7xl gap-12 px-4 pb-8 md:px-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold md:text-3xl">{page.guide.title}</h2>
            {page.guide.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="max-w-3xl leading-relaxed text-muted-foreground">
                {p}
              </p>
            ))}
          </div>
          <div className="flex flex-col gap-6">
            <h2 className="text-2xl font-bold md:text-3xl">Frequently asked questions</h2>
            <FaqList faqs={page.faqs} />
          </div>
        </div>
        <nav aria-label="Other local pages" className="flex flex-col gap-4 self-start rounded-2xl bg-card p-6">
          <p className="eyebrow text-primary">Also serving</p>
          <ul className="flex flex-col divide-y divide-border">
            {others.map((l) => (
              <li key={l.slug}>
                <Link href={`/${l.slug}`} className="flex items-center justify-between py-3 text-sm font-medium hover:text-primary">
                  {l.navLabel}
                  <span aria-hidden>→</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </section>

      {related.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-16 md:px-8">
          <h2 className="text-2xl font-bold md:text-3xl">Helpful guides</h2>
          <div className="mt-8 grid gap-10 md:grid-cols-3">
            {related.map((p) => (
              <BlogCard key={p.slug} post={p} />
            ))}
          </div>
        </section>
      )}

      <WhatsAppCta title="Let us help you choose" text="Send us a message with what you are looking for and we will reply with options." message={page.message} placement="location-cta" />
      <JsonLd data={faqSchema(page.faqs)} />
    </>
  )
}
