import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import type { ProductEntry } from '@/lib/cms'
import { buttonStyles } from '@/lib/styles'
import { Breadcrumbs } from './breadcrumbs'
import { FaqList, WhatsAppCta } from './blocks'
import { FilterableGrid, FilterItem } from './filterable-grid'
import { JsonLd } from './json-ld'
import { ProductCard } from './product-card'
import { GoldLine } from './reveal'
import { WhatsAppLink } from './whatsapp-link'
import { WhatsAppIcon } from './brand-icons'
import { faqSchema } from '@/lib/schema'
import { absoluteUrl } from '@/lib/site'

export function CollectionPage({
  crumb,
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  products,
  message,
  placement,
  faqs,
  localLinks,
  children,
  cta,
}: {
  crumb: { name: string; href: string }
  eyebrow: string
  title: string
  intro: string
  image: string
  imageAlt: string
  products: ProductEntry[]
  message: string
  placement: string
  faqs?: { q: string; a: string }[]
  localLinks?: { href: string; label: string }[]
  children?: ReactNode
  cta: { title: string; text: string }
}) {
  const filters = Array.from(new Set(products.flatMap((p) => p.data.collections)))
  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: crumb.name,
    itemListElement: products.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: absoluteUrl(`/product/${p.slug}`),
      name: p.title,
    })),
  }

  return (
    <>
      <section className="relative isolate -mt-18 overflow-hidden bg-deep pt-18 text-ivory">
        <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--deep)_20%,color-mix(in_oklab,var(--deep)_55%,transparent))]" />
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-20 md:px-8 md:py-28">
          <Breadcrumbs items={[crumb]} tone="light" />
          <div className="flex max-w-2xl flex-col gap-5">
            <p className="eyebrow flex items-center gap-3 text-gold">
              <GoldLine className="w-8" />
              {eyebrow}
            </p>
            <h1 className="text-balance text-4xl font-extrabold leading-[1.05] md:text-6xl">{title}</h1>
            <p className="text-pretty text-lg leading-relaxed text-ivory/85">{intro}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <WhatsAppLink message={message} placement={`${placement}-hero`} className={buttonStyles('gold', 'lg')}>
                <WhatsAppIcon className="size-5" />
                Ask on WhatsApp
              </WhatsAppLink>
              <Link href="#collection" className={buttonStyles('ghost-light', 'lg')}>
                Browse the collection
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="collection" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 md:px-8 md:py-24">
        <FilterableGrid filters={filters} label={`Filter ${crumb.name}`}>
          {products.map((p, i) => (
            <FilterItem key={p.slug} tags={p.data.collections}>
              <ProductCard product={p} priority={i < 3} />
            </FilterItem>
          ))}
        </FilterableGrid>
      </section>

      {children}

      {(faqs?.length || localLinks?.length) && (
        <section className="mx-auto grid max-w-7xl gap-12 px-4 pb-8 md:px-8 lg:grid-cols-[1.5fr_1fr]">
          {faqs?.length ? (
            <div className="flex flex-col gap-6">
              <h2 className="text-2xl font-bold md:text-3xl">Common questions</h2>
              <FaqList faqs={faqs} />
              <JsonLd data={faqSchema(faqs)} />
            </div>
          ) : (
            <div />
          )}
          {localLinks?.length ? (
            <nav aria-label="Local guides" className="flex flex-col gap-4 rounded-2xl bg-card p-6">
              <p className="eyebrow text-primary">Local guides</p>
              <ul className="flex flex-col divide-y divide-border">
                {localLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="flex items-center justify-between py-3 text-sm font-medium hover:text-primary">
                      {l.label}
                      <span aria-hidden>→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
        </section>
      )}

      <WhatsAppCta title={cta.title} text={cta.text} message={message} placement={`${placement}-cta`} />
      <JsonLd data={itemList} />
    </>
  )
}
