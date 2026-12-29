import Image from 'next/image'
import Link from 'next/link'
import { formatDate } from 'v0-cms/react'
import { Breadcrumbs } from '@/components/site/breadcrumbs'
import { BlogCard } from '@/components/site/blog-card'
import { SectionHeading } from '@/components/site/blocks'
import { getPosts } from '@/lib/cms'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Mattress & Furniture Tips – Sleep Fit',
  description: 'Mattress buying guides, bed and sofa design ideas, and sleep tips from Sleep Fit Mattresses in Karimnagar.',
  path: '/blog',
  absoluteTitle: true,
})

export default async function BlogPage() {
  const [lead, ...rest] = await getPosts()
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-8 md:py-16">
      <Breadcrumbs items={[{ name: 'Blog', href: '/blog' }]} />
      <SectionHeading as="h1" eyebrow="The Sleep Fit journal" title="Mattress and furniture tips" intro="Practical guides to help you sleep better and furnish your home with confidence." className="mt-8" />
      {lead && (
        <article className="group relative mt-12 grid gap-8 overflow-hidden rounded-3xl bg-card md:grid-cols-2">
          <div className="relative aspect-[4/3] md:aspect-auto">
            {lead.data.image && <Image src={lead.data.image} alt={lead.data.imageAlt ?? ''} fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />}
          </div>
          <div className="flex flex-col justify-center gap-4 p-6 md:p-10">
            <p className="flex gap-2 text-xs text-muted-foreground">
              <span className="eyebrow text-[0.65rem] text-primary">{lead.data.category}</span>·{lead.data.date && <time dateTime={lead.data.date}>{formatDate(lead.data.date)}</time>}
            </p>
            <h2 className="text-balance text-3xl font-bold leading-tight">
              <Link href={`/blog/${lead.slug}`} className="after:absolute after:inset-0 after:content-[''] group-hover:text-primary">
                {lead.title}
              </Link>
            </h2>
            <p className="leading-relaxed text-muted-foreground">{lead.data.description}</p>
            <span className="text-sm font-semibold text-primary" aria-hidden>
              Read more →
            </span>
          </div>
        </article>
      )}
      <div className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((p) => (
          <BlogCard key={p.slug} post={p} />
        ))}
      </div>
    </div>
  )
}
