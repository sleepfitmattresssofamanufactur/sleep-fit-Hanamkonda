import Link from 'next/link'
import { Hero } from '@/components/home/hero'
import { InstagramGallery, LatestPosts, ProductRow, ShopByCategory, SofaFeature, Testimonials, WhyChoose } from '@/components/home/sections'
import { WhatsAppCta } from '@/components/site/blocks'
import { getInstagramPosts, getPosts, getProducts, getTestimonials } from '@/lib/cms'
import { locationPages } from '@/lib/locations'
import { pageMetadata } from '@/lib/seo'
import { whatsappMessages } from '@/lib/site'

export const metadata = pageMetadata({
  title: 'Sleep Fit Mattresses – Beds & Sofas in Hanamkonda, Serving Karimnagar',
  description:
    'Premium mattresses, beautifully designed beds and customised sofas from our Hanamkonda showroom, serving Karimnagar and nearby cities. Try mattresses in person or design your sofa with us on WhatsApp.',
  path: '/',
  absoluteTitle: true,
})

export default async function HomePage() {
  const [all, testimonials, instagram, posts] = await Promise.all([getProducts(), getTestimonials(), getInstagramPosts(), getPosts(3)])
  const mattresses = all.filter((p) => p.data.category === 'mattresses' && p.data.bestseller)
  const beds = all.filter((p) => p.data.category === 'beds')
  const sofas = all.filter((p) => p.data.category === 'sofas')
  const featured = all.filter((p) => p.data.featured && p.data.category !== 'mattresses')

  return (
    <>
      <Hero />
      <ShopByCategory />
      <ProductRow
        eyebrow="Bestselling mattresses"
        title="The mattresses Karimnagar sleeps on"
        products={mattresses}
        href="/mattresses"
        linkLabel="All mattresses"
        muted
      />
      <ProductRow eyebrow="Premium bed collections" title="Beds that anchor the room" products={beds} href="/beds" linkLabel="All beds" />
      <SofaFeature />
      <ProductRow eyebrow="Custom sofa collection" title="Sofas built to your room" products={sofas} href="/sofas" linkLabel="All sofas" />
      <WhyChoose />
      <ProductRow eyebrow="Featured products" title="Finishing touches for every room" products={featured} href="/accessories" linkLabel="Accessories" muted />
      <Testimonials items={testimonials.map((t) => ({ name: t.data.name, location: t.data.location, quote: t.data.quote, product: t.data.product }))} />
      <InstagramGallery posts={instagram.map((p) => ({ caption: p.data.caption, image: p.data.image, postUrl: p.data.postUrl }))} />
      <LatestPosts posts={posts} />
      <section aria-label="Areas we serve" className="mx-auto max-w-7xl px-4 pt-16 md:px-8">
        <p className="eyebrow text-primary">Serving Karimnagar, Hanamkonda and Warangal</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {locationPages.map((l) => (
            <li key={l.slug}>
              <Link href={`/${l.slug}`} className="inline-flex rounded-full border border-border bg-card px-4 py-2 text-sm hover:border-primary hover:text-primary">
                {l.navLabel}
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <WhatsAppCta
        title="Ready for fresher mornings?"
        text="Tell us what you are looking for — a mattress, a bed or a custom sofa — and we will share options on WhatsApp."
        message={whatsappMessages.general}
        placement="home-final"
      />
    </>
  )
}
