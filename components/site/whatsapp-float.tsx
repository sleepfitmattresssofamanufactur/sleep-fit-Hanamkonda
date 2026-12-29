'use client'

import { usePathname } from 'next/navigation'
import { whatsappMessages } from '@/lib/site'
import { WhatsAppLink } from './whatsapp-link'
import { WhatsAppIcon } from './brand-icons'

function messageFor(pathname: string) {
  if (pathname.startsWith('/mattress')) return whatsappMessages.mattress
  if (pathname.startsWith('/sofa')) return whatsappMessages.sofa
  if (pathname.startsWith('/bed')) return whatsappMessages.bed
  if (pathname.startsWith('/accessories')) return whatsappMessages.accessories
  return whatsappMessages.general
}

export function WhatsAppFloat() {
  const pathname = usePathname()
  return (
    <WhatsAppLink
      message={messageFor(pathname)}
      placement="floating"
      ariaLabel="Chat with Sleep Fit on WhatsApp"
      className="wa-pulse group fixed right-4 bottom-4 z-50 flex items-center gap-2 rounded-full bg-primary p-4 text-primary-foreground shadow-lg transition-transform hover:scale-105 md:right-6 md:bottom-6"
    >
      <WhatsAppIcon className="size-6" />
      <span className="hidden pr-1 font-heading text-sm font-semibold md:inline">Chat with us</span>
    </WhatsAppLink>
  )
}
