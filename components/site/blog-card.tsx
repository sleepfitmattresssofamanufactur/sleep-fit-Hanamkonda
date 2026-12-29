import Image from 'next/image'
import Link from 'next/link'
import { formatDate } from 'v0-cms/react'
import type { PostEntry } from '@/lib/cms'

export function BlogCard({ post }: { post: PostEntry }) {
  const { data } = post
  return (
    <article className="group relative flex flex-col gap-4">
      <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-muted">
        {data.image && (
          <Image
            src={data.image}
            alt={data.imageAlt ?? ''}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        )}
      </div>
      <div className="flex flex-col gap-2">
        <p className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="eyebrow text-[0.65rem] text-primary">{data.category}</span>
          <span aria-hidden>·</span>
          {data.date && <time dateTime={data.date}>{formatDate(data.date)}</time>}
        </p>
        <h3 className="text-xl font-bold leading-snug text-balance">
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 after:content-[''] group-hover:text-primary">
            {post.title}
          </Link>
        </h3>
        {data.description && <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">{data.description}</p>}
        <span className="text-sm font-semibold text-primary" aria-hidden>
          Read more →
        </span>
      </div>
    </article>
  )
}
