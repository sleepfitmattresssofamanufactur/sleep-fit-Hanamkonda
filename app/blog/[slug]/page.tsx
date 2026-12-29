import Image from 'next/image'
import { notFound } from 'next/navigation'
import { Content, formatDate } from 'v0-cms/react'
import { Breadcrumbs } from '@/components/site/breadcrumbs'
import { BlogCard } from '@/components/site/blog-card'
import { WhatsAppCta } from '@/components/site/blocks'
import { JsonLd } from '@/components/site/json-ld'
import { ProductCard } from '@/components/site/product-card'
import { getPost, getPosts, getProductsBySlugs } from '@/lib/cms'
import { blogPostingSchema } from '@/lib/schema'
import { pageMetadata } from '@/lib/seo'
import { whatsappMessages } from '@/lib/site'

export const dynamicParams = false

export async function generateStaticParams() {
  const posts = await getPosts()
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const post = await getPost((await params).slug)
  if (!post) return {}
  return pageMetadata({
    title: post.data.seoTitle ?? post.title,
    description: post.data.description ?? '',
    path: `/blog/${post.slug}`,
    image: post.data.image ?? undefined,
    type: 'article',
  })
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = await getPost((await params).slug)
  if (!post) notFound()
  const { data } = post
  const [products, all] = await Promise.all([getProductsBySlugs(data.relatedProducts), getPosts()])
  const more = all.filter((p) => p.slug !== post.slug && p.data.category === data.category).slice(0, 3)
  const message =
    data.category === 'Sofas' ? whatsappMessages.sofa : data.category === 'Beds' ? whatsappMessages.bed : whatsappMessages.mattress

  return (
    <>
      <article>
        <header className="mx-auto flex max-w-3xl flex-col gap-6 px-4 pt-10 md:px-8 md:pt-16">
          <Breadcrumbs items={[{ name: 'Blog', href: '/blog' }, { name: post.title, href: `/blog/${post.slug}` }]} />
          <p className="flex gap-2 text-sm text-muted-foreground">
            <span className="eyebrow text-primary">{data.category}</span>·{data.date && <time dateTime={data.date}>{formatDate(data.date)}</time>}
          </p>
          <h1 className="text-balance text-4xl font-extrabold leading-tight md:text-5xl">{post.title}</h1>
          {data.description && <p className="text-pretty text-lg leading-relaxed text-muted-foreground">{data.description}</p>}
        </header>
        {data.image && (
          <div className="relative mx-auto mt-10 aspect-[16/9] max-w-5xl overflow-hidden md:rounded-3xl">
            <Image src={data.image} alt={data.imageAlt ?? ''} fill priority sizes="(min-width: 1024px) 64rem, 100vw" className="object-cover" />
          </div>
        )}
        <Content
          markdown={post.body}
          className="prose prose-lg prose-neutral mx-auto max-w-3xl px-4 py-12 md:px-8 prose-headings:font-heading prose-a:text-primary prose-a:underline-offset-4 prose-table:text-sm"
        />
      </article>

      {products.length > 0 && (
        <section className="bg-card">
          <div className="mx-auto max-w-7xl px-4 py-16 md:px-8">
            <h2 className="text-2xl font-bold md:text-3xl">Products mentioned</h2>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((p) => (
                <li key={p.slug}>
                  <ProductCard product={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {more.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-16 md:px-8">
          <h2 className="text-2xl font-bold md:text-3xl">Keep reading</h2>
          <div className="mt-8 grid gap-10 md:grid-cols-3">
            {more.map((p) => (
              <BlogCard key={p.slug} post={p} />
            ))}
          </div>
        </section>
      )}

      <WhatsAppCta title="Have a question about this?" text="Message us on WhatsApp and we will help you choose." message={message} placement="blog-post" />
      <JsonLd data={blogPostingSchema({ title: post.title, description: data.description, image: data.image ?? undefined, slug: post.slug, date: data.date })} />
    </>
  )
}
