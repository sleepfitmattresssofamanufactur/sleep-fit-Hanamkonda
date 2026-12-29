import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { breadcrumbSchema, type Crumb } from '@/lib/schema'
import { cn } from '@/lib/utils'
import { JsonLd } from './json-ld'

export function Breadcrumbs({ items, className, tone = 'dark' }: { items: Crumb[]; className?: string; tone?: 'dark' | 'light' }) {
  const all = [{ name: 'Home', href: '/' }, ...items]
  return (
    <>
      <nav aria-label="Breadcrumb" className={className}>
        <ol className={cn('flex flex-wrap items-center gap-1 text-xs', tone === 'light' ? 'text-ivory/75' : 'text-muted-foreground')}>
          {all.map((c, i) => {
            const last = i === all.length - 1
            return (
              <li key={c.href} className="flex items-center gap-1">
                {last ? (
                  <span aria-current="page" className={tone === 'light' ? 'text-ivory' : 'text-foreground'}>
                    {c.name}
                  </span>
                ) : (
                  <>
                    <Link href={c.href} className="hover:text-gold hover:underline underline-offset-4">
                      {c.name}
                    </Link>
                    <ChevronRight className="size-3" aria-hidden />
                  </>
                )}
              </li>
            )
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbSchema(all)} />
    </>
  )
}
