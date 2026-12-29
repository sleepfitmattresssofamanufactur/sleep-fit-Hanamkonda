'use client'

import type { ReactNode } from 'react'
import { track } from '@vercel/analytics'
import { whatsappUrl } from '@/lib/site'
import { cn } from '@/lib/utils'

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

export function trackWhatsAppClick(placement: string, item?: string) {
  const props = { placement, item: item ?? 'general' }
  track('whatsapp_click', props)
  window.gtag?.('event', 'whatsapp_click', props)
  if (item && item !== 'general') window.gtag?.('event', 'generate_lead', { method: 'whatsapp', ...props })
}

export function WhatsAppLink({
  message,
  placement,
  item,
  className,
  children,
  ariaLabel,
}: {
  message?: string
  placement: string
  item?: string
  className?: string
  children: ReactNode
  ariaLabel?: string
}) {
  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      onClick={() => trackWhatsAppClick(placement, item)}
      className={cn(className)}
    >
      {children}
    </a>
  )
}
