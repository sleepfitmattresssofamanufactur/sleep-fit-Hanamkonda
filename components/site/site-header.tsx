'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { navLinks, site, whatsappMessages } from '@/lib/site'
import { buttonStyles } from '@/lib/styles'
import { cn } from '@/lib/utils'
import { WhatsAppLink } from './whatsapp-link'
import { InstagramIcon, WhatsAppIcon } from './brand-icons'

export function SiteHeader() {
  const pathname = usePathname()
  const mobileMenuRef = useRef<HTMLDetailsElement>(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (mobileMenuRef.current) mobileMenuRef.current.open = false
  }, [pathname])

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

  return (
    <header
      className={cn(
        'sticky top-0 z-50 transition-all duration-500',
        scrolled ? 'bg-background/90 shadow-[0_1px_0_var(--border)] backdrop-blur-md' : 'bg-background',
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 md:h-20 md:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="Sleep Fit Mattresses home">
          <Image
            src={site.logo}
            alt="Sleep Fit Mattresses logo"
            width={56}
            height={56}
            priority
            className="size-12 rounded-full md:size-14"
          />
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="font-heading text-lg font-extrabold tracking-tight text-primary">SLEEP FIT</span>
            <span className="eyebrow text-[0.6rem] text-muted-foreground">Mattresses</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                  className={cn(
                    'relative rounded-full px-3 py-2 text-sm font-medium transition-colors hover:text-primary',
                    isActive(link.href) ? 'text-primary' : 'text-foreground/80',
                  )}
                >
                  {link.label}
                  {isActive(link.href) && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-3 -bottom-0.5 h-px bg-gold"
                      transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <WhatsAppLink
            message={whatsappMessages.general}
            placement="header"
            className={buttonStyles('primary', 'sm', 'hidden sm:inline-flex')}
          >
            <WhatsAppIcon className="size-4" />
            WhatsApp Us
          </WhatsAppLink>
          <details ref={mobileMenuRef} className="group relative z-50 lg:hidden">
            <summary
              className="flex size-12 cursor-pointer touch-manipulation list-none items-center justify-center rounded-full border border-border text-foreground [&::-webkit-details-marker]:hidden"
              aria-label="Toggle navigation menu"
              aria-controls="mobile-menu"
            >
              <Menu className="size-5 group-open:hidden" />
              <X className="hidden size-5 group-open:block" />
            </summary>
            <div
              id="mobile-menu"
              className="fixed inset-x-0 top-18 bottom-0 z-40 overflow-y-auto bg-background px-6 pb-10 pt-4 md:top-20 lg:hidden"
            >
              <nav aria-label="Mobile">
                <ul className="flex flex-col">
                  {navLinks.map((link) => (
                    <li key={link.href} className="border-b border-border">
                      <Link
                        href={link.href}
                        aria-current={isActive(link.href) ? 'page' : undefined}
                        className={cn(
                          'flex items-center justify-between py-4 font-heading text-2xl font-semibold',
                          isActive(link.href) ? 'text-primary' : 'text-foreground',
                        )}
                      >
                        {link.label}
                        {isActive(link.href) && <span className="gold-rule" aria-hidden />}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="mt-8 flex flex-col gap-3">
                <WhatsAppLink
                  message={whatsappMessages.general}
                  placement="mobile-menu"
                  className={buttonStyles('primary', 'lg', 'w-full')}
                >
                  <WhatsAppIcon className="size-5" />
                  Chat on WhatsApp
                </WhatsAppLink>
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonStyles('outline', 'lg', 'w-full')}
                >
                  <InstagramIcon className="size-5" />
                  {site.social.instagramHandle}
                </a>
              </div>
            </div>
          </details>
        </div>
      </div>
    </header>
  )
}
