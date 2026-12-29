import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { ProductEntry } from '@/lib/cms'
import { productMessage } from '@/lib/site'
import { WhatsAppLink } from './whatsapp-link'
import { WhatsAppIcon } from './brand-icons'

export function ProductCard({ product, priority = false }: { product: ProductEntry; priority?: boolean }) {
  const { data } = product
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-card shadow-[0_1px_0_var(--border)] transition-shadow duration-500 hover:shadow-[0_24px_48px_-24px_color-mix(in_oklab,var(--deep)_35%,transparent)]">
      <Link href={`/product/${product.slug}`} className="relative block aspect-[4/3] overflow-hidden bg-muted">
        <Image
          src={data.image}
          alt={data.imageAlt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {data.bestseller && (
          <span className="absolute top-3 left-3 rounded-full bg-deep px-3 py-1 font-heading text-[0.65rem] font-semibold tracking-[0.18em] text-gold uppercase">
            Bestseller
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="eyebrow text-[0.65rem] text-primary">{data.type}</p>
        <h3 className="text-lg font-bold leading-snug text-balance">
          <Link href={`/product/${product.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {product.title}
          </Link>
        </h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">{data.description}</p>
        {data.sizes.length > 0 && (
          <p className="text-xs text-muted-foreground">
            <span className="font-semibold text-foreground">Sizes:</span> {data.sizes.join(' · ')}
          </p>
        )}
        <div className="mt-auto flex items-center justify-between gap-3 pt-3">
          <WhatsAppLink
            message={productMessage(product.title)}
            placement="product-card"
            item={product.slug}
            className="relative z-10 inline-flex h-10 items-center gap-2 rounded-full bg-primary px-4 font-heading text-xs font-semibold text-primary-foreground transition-colors hover:bg-deep"
          >
            <WhatsAppIcon className="size-4" />
            Enquire
          </WhatsAppLink>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary" aria-hidden>
            Details
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </article>
  )
}
