import type { ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'
import { buttonStyles } from '@/lib/styles'
import { cn } from '@/lib/utils'
import { GoldLine, Reveal } from './reveal'
import { WhatsAppLink } from './whatsapp-link'
import { WhatsAppIcon } from './brand-icons'

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  tone = 'dark',
  as: Tag = 'h2',
  className,
}: {
  eyebrow?: string
  title: ReactNode
  intro?: ReactNode
  align?: 'left' | 'center'
  tone?: 'dark' | 'light'
  as?: 'h1' | 'h2'
  className?: string
}) {
  return (
    <Reveal className={cn('flex max-w-2xl flex-col gap-4', align === 'center' && 'mx-auto items-center text-center', className)}>
      {eyebrow && (
        <div className={cn('flex items-center gap-3', align === 'center' && 'justify-center')}>
          <GoldLine className="w-8" />
          <p className={cn('eyebrow', tone === 'light' ? 'text-gold' : 'text-primary')}>{eyebrow}</p>
        </div>
      )}
      <Tag
        className={cn(
          'text-balance font-bold leading-[1.1]',
          Tag === 'h1' ? 'text-4xl md:text-6xl' : 'text-3xl md:text-5xl',
          tone === 'light' ? 'text-ivory' : 'text-foreground',
        )}
      >
        {title}
      </Tag>
      {intro && (
        <p className={cn('text-pretty text-base leading-relaxed md:text-lg', tone === 'light' ? 'text-ivory/80' : 'text-muted-foreground')}>
          {intro}
        </p>
      )}
    </Reveal>
  )
}

export function WhatsAppCta({
  title,
  text,
  message,
  placement,
  label = 'Chat on WhatsApp',
}: {
  title: ReactNode
  text: ReactNode
  message: string
  placement: string
  label?: string
}) {
  return (
    <section className="px-4 py-16 md:px-8 md:py-24">
      <Reveal className="relative mx-auto flex max-w-6xl flex-col items-start gap-8 overflow-hidden rounded-3xl bg-deep px-6 py-12 text-deep-foreground md:flex-row md:items-center md:justify-between md:px-14 md:py-16">
        <div className="flex max-w-xl flex-col gap-4">
          <GoldLine className="w-12" />
          <h2 className="text-balance text-3xl font-bold md:text-4xl">{title}</h2>
          <p className="text-pretty leading-relaxed text-deep-foreground/80">{text}</p>
        </div>
        <WhatsAppLink message={message} placement={placement} className={buttonStyles('gold', 'lg', 'shrink-0')}>
          <WhatsAppIcon className="size-5" />
          {label}
        </WhatsAppLink>
      </Reveal>
    </section>
  )
}

export function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-border border-y border-border">
      {faqs.map((f) => (
        <details key={f.q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-semibold md:text-lg [&::-webkit-details-marker]:hidden">
            {f.q}
            <ChevronDown className="size-5 shrink-0 text-primary transition-transform group-open:rotate-180" aria-hidden />
          </summary>
          <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">{f.a}</p>
        </details>
      ))}
    </div>
  )
}
