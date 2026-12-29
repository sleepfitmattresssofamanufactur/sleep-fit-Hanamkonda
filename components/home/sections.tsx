import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Clock, Ruler, Palette, Sofa, MessageCircle, BedDouble, ShieldCheck, Store } from 'lucide-react'
import type { ProductEntry, PostEntry } from '@/lib/cms'
import { buttonStyles } from '@/lib/styles'
import { site, whatsappMessages } from '@/lib/site'
import { SectionHeading } from '@/components/site/blocks'
import { ProductCard } from '@/components/site/product-card'
import { BlogCard } from '@/components/site/blog-card'
import { Reveal } from '@/components/site/reveal'
import { WhatsAppLink } from '@/components/site/whatsapp-link'
import { InstagramIcon, WhatsAppIcon } from '@/components/site/brand-icons'

const categoryTiles = [
  { href: '/mattresses', label: 'Mattresses', text: 'Orthopedic, memory foam, pocket spring, latex, cool gel and hybrid.', image: '/images/sleep-fit-memory-foam-mattress.png', alt: 'Sleep Fit memory foam mattress', span: 'md:col-span-2 md:row-span-2' },
  { href: '/beds', label: 'Beds & Cots', text: 'Upholstered, wooden and storage beds.', image: '/images/sleep-fit-upholstered-king-bed.png', alt: 'Sleep Fit upholstered king bed', span: '' },
  { href: '/sofas', label: 'Custom Sofas', text: 'L-shaped, U-shaped, sectional and luxury.', image: '/images/sleep-fit-custom-l-shaped-sofa.png', alt: 'Custom L-shaped sofa by Sleep Fit', span: '' },
  { href: '/accessories', label: 'Accessories', text: 'Pillows, cushions and protectors.', image: '/images/sleep-fit-premium-pillows.png', alt: 'Sleep Fit premium pillows', span: 'md:col-span-2' },
]

export function ShopByCategory() {
  return (
    <section id="categories" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 md:px-8 md:py-28">
      <SectionHeading eyebrow="Shop by category" title="Everything for a better night and a better home" />
      <div className="mt-12 grid auto-rows-[15rem] gap-4 md:grid-cols-4 md:auto-rows-[16rem]">
        {categoryTiles.map((c, i) => (
          <Reveal key={c.href} delay={i * 0.08} className={c.span}>
            <Link href={c.href} className="group relative flex h-full overflow-hidden rounded-2xl bg-deep text-ivory">
              <Image src={c.image} alt={c.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute inset-0 bg-[linear-gradient(to_top,var(--deep),transparent_65%)]" />
              <span className="relative mt-auto flex w-full items-end justify-between gap-4 p-6">
                <span className="flex flex-col gap-1">
                  <span className="font-heading text-2xl font-bold">{c.label}</span>
                  <span className="text-sm text-ivory/80">{c.text}</span>
                </span>
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gold text-deep transition-transform group-hover:rotate-45">
                  <ArrowUpRight className="size-5" aria-hidden />
                </span>
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export function ProductRow({
  eyebrow,
  title,
  intro,
  products,
  href,
  linkLabel,
  muted = false,
}: {
  eyebrow: string
  title: string
  intro?: string
  products: ProductEntry[]
  href: string
  linkLabel: string
  muted?: boolean
}) {
  if (!products.length) return null
  return (
    <section className={muted ? 'bg-card' : undefined}>
      <div className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow={eyebrow} title={title} intro={intro} />
          <Link href={href} className={buttonStyles('outline', 'md', 'self-start md:self-auto')}>
            {linkLabel}
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.slice(0, 3).map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08} className="h-full">
              <li className="h-full">
                <ProductCard product={p} />
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

const sofaSteps = [
  { icon: Sofa, title: 'Choose your design', text: 'L-shaped, U-shaped, sectional or luxury.' },
  { icon: Palette, title: 'Pick fabric & colour', text: 'Velvet, chenille, linen-look and more.' },
  { icon: Ruler, title: 'Share dimensions', text: 'Your wall length and room size.' },
  { icon: MessageCircle, title: 'Finalise on WhatsApp', text: 'We guide you through every detail.' },
]

export function SofaFeature() {
  return (
    <section className="bg-deep text-deep-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 md:px-8 md:py-28 lg:grid-cols-2 lg:items-center">
        <Reveal className="relative aspect-[4/5] overflow-hidden rounded-3xl lg:aspect-[4/5]">
          <Image src="/images/sleep-fit-sofa-craftsmanship.png" alt="Craftsman finishing a custom Sleep Fit sofa" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-full bg-ivory px-4 py-2 text-deep">
            <Clock className="size-5 text-primary" aria-hidden />
            <span className="font-heading text-sm font-bold">Designed with you in 30 minutes</span>
          </div>
        </Reveal>
        <div className="flex flex-col gap-10">
          <SectionHeading
            tone="light"
            eyebrow="Custom sofa in 30 minutes"
            title={
              <>
                Your Sofa. Your Style. <span className="text-gold">Customised in Just 30 Minutes!</span>
              </>
            }
            intro="Tell us how you live and we will design a sofa around it — the shape, fabric, colour and size — in a quick WhatsApp consultation."
          />
          <ol className="grid gap-6 sm:grid-cols-2">
            {sofaSteps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08}>
                <li className="flex gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-gold/50 text-gold">
                    <s.icon className="size-5" aria-hidden />
                  </span>
                  <span className="flex flex-col gap-1">
                    <span className="font-heading font-semibold">{s.title}</span>
                    <span className="text-sm leading-relaxed text-deep-foreground/75">{s.text}</span>
                  </span>
                </li>
              </Reveal>
            ))}
          </ol>
          <div className="flex flex-wrap gap-3">
            <Link href="/sofas#customise" className={buttonStyles('gold', 'lg')}>
              Start customising
            </Link>
            <WhatsAppLink message={whatsappMessages.sofa} placement="home-sofa" className={buttonStyles('ghost-light', 'lg')}>
              <WhatsAppIcon className="size-5" />
              Chat about a sofa
            </WhatsAppLink>
          </div>
          <p className="text-xs text-deep-foreground/60">
            The 30 minutes refers to the design consultation. Manufacturing and delivery timelines are confirmed separately.
          </p>
        </div>
      </div>
    </section>
  )
}

const reasons = [
  { icon: BedDouble, title: 'Try before you buy', text: 'Lie down on every mattress at our Hanamkonda showroom before you decide.' },
  { icon: Sofa, title: 'Sofas made around you', text: 'Shape, fabric, colour and size chosen by you, guided by us.' },
  { icon: ShieldCheck, title: 'Comfort-first choices', text: 'Six mattress families so you can match firmness to how you sleep.' },
  { icon: Store, title: 'Local and easy to reach', text: 'Message us on WhatsApp any time to check models, sizes and designs.' },
]

export function WhyChoose() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-28">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <div className="flex flex-col gap-8">
          <SectionHeading eyebrow="Why choose Sleep Fit?" title="Better sleep starts with an honest choice" />
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image src="/images/sleep-fit-fresh-morning-lifestyle.png" alt="Person waking up refreshed in a bright bedroom" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
        </div>
        <ul className="grid gap-px overflow-hidden rounded-3xl bg-border sm:grid-cols-2">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.08} className="bg-card">
              <li className="flex h-full flex-col gap-4 p-8">
                <r.icon className="size-7 text-primary" aria-hidden />
                <h3 className="text-lg font-bold">{r.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{r.text}</p>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Testimonials({ items }: { items: { name: string; location?: string; quote: string; product?: string }[] }) {
  return (
    <section className="bg-card">
      <div className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-24">
        <SectionHeading eyebrow="Customer stories" title="Fresh mornings, in our customers' words" align="center" />
        {items.length ? (
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {items.map((t, i) => (
              <Reveal key={t.name + i} delay={i * 0.08}>
                <li className="flex h-full flex-col gap-6 rounded-2xl bg-background p-8">
                  <p className="font-heading text-4xl leading-none text-gold" aria-hidden>
                    “
                  </p>
                  <blockquote className="text-pretty leading-relaxed">{t.quote}</blockquote>
                  <p className="mt-auto text-sm">
                    <span className="font-semibold">{t.name}</span>
                    {t.location && <span className="text-muted-foreground"> · {t.location}</span>}
                  </p>
                </li>
              </Reveal>
            ))}
          </ul>
        ) : (
          <Reveal className="mx-auto mt-10 flex max-w-xl flex-col items-center gap-5 text-center">
            <p className="leading-relaxed text-muted-foreground">
              Bought a mattress, bed or sofa from Sleep Fit? We would love to hear how you are sleeping. Share your experience with us on WhatsApp or Google.
            </p>
            <WhatsAppLink
              message="Hi Sleep Fit, I would like to share a review of my purchase."
              placement="home-testimonials"
              className={buttonStyles('primary', 'md')}
            >
              <WhatsAppIcon className="size-4" />
              Share your experience
            </WhatsAppLink>
          </Reveal>
        )}
      </div>
    </section>
  )
}

export function InstagramGallery({ posts }: { posts: { caption: string; image: string; postUrl?: string }[] }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-24">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading eyebrow={site.social.instagramHandle} title="Follow our latest designs on Instagram" />
        <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className={buttonStyles('outline', 'md', 'self-start md:self-auto')}>
          <InstagramIcon className="size-4" />
          Follow us
        </a>
      </div>
      <ul className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
        {posts.map((p, i) => (
          <Reveal key={p.image + i} delay={i * 0.05}>
            <li>
              <a
                href={p.postUrl ?? site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-square overflow-hidden rounded-xl bg-muted"
              >
                <Image src={p.image} alt={p.caption} fill sizes="(min-width: 1024px) 16vw, (min-width: 768px) 33vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                <span className="absolute inset-0 flex items-end bg-deep/0 p-3 text-xs text-ivory opacity-0 transition-all group-hover:bg-deep/60 group-hover:opacity-100 group-focus-visible:bg-deep/60 group-focus-visible:opacity-100">
                  {p.caption}
                </span>
              </a>
            </li>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}

export function LatestPosts({ posts }: { posts: PostEntry[] }) {
  if (!posts.length) return null
  return (
    <section className="bg-card">
      <div className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="From the blog" title="Mattress and furniture tips" />
          <Link href="/blog" className={buttonStyles('outline', 'md', 'self-start md:self-auto')}>
            All articles
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {posts.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <BlogCard post={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
