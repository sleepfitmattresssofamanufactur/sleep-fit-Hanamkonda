import Image from 'next/image'
import Link from 'next/link'
import { MapPin } from 'lucide-react'
import { categories, navLinks, site, whatsappMessages } from '@/lib/site'
import { locationPages } from '@/lib/locations'
import { WhatsAppLink } from './whatsapp-link'
import { FacebookIcon, InstagramIcon, WhatsAppIcon, YouTubeIcon } from './brand-icons'

const socials = [
  { href: site.social.instagram, label: 'Instagram', Icon: InstagramIcon },
  { href: site.social.facebook, label: 'Facebook', Icon: FacebookIcon },
  { href: site.social.youtube, label: 'YouTube', Icon: YouTubeIcon },
]

export function SiteFooter() {
  return (
    <footer className="bg-deep text-deep-foreground">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-10 md:px-8 md:pt-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="flex flex-col gap-5 lg:col-span-4">
            <Link href="/" className="flex items-center gap-3" aria-label="Sleep Fit Mattresses home">
              <Image src={site.logo} alt="Sleep Fit Mattresses logo" width={64} height={64} className="size-16 rounded-full" />
              <span className="flex flex-col">
                <span className="font-heading text-xl font-extrabold tracking-tight">SLEEP FIT</span>
                <span className="eyebrow text-[0.6rem] text-gold">Mattresses</span>
              </span>
            </Link>
            <p className="max-w-xs text-pretty font-heading text-lg italic text-gold">{site.tagline}</p>
            <p className="max-w-sm text-sm leading-relaxed text-deep-foreground/75">
              Premium mattresses, beds and customised sofas from our showroom in {site.location.city}, Telangana.
            </p>
            <ul className="flex gap-2" aria-label="Social media">
              {socials.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Sleep Fit on ${label}`}
                    className="inline-flex size-11 items-center justify-center rounded-full border border-deep-foreground/20 transition-colors hover:border-gold hover:text-gold"
                  >
                    <Icon />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <FooterColumn title="Quick links" className="lg:col-span-2">
            {navLinks.map((l) => (
              <FooterLink key={l.href} href={l.href}>
                {l.label}
              </FooterLink>
            ))}
          </FooterColumn>

          <FooterColumn title="Collections" className="lg:col-span-3">
            {Object.values(categories).map((c) => (
              <FooterLink key={c.href} href={c.href}>
                {c.label}
              </FooterLink>
            ))}
            <FooterLink href="/sofas#customise">Customise your sofa</FooterLink>
            {locationPages.map((l) => (
              <FooterLink key={l.slug} href={`/${l.slug}`}>
                {l.navLabel}
              </FooterLink>
            ))}
          </FooterColumn>

          <div className="flex flex-col gap-4 lg:col-span-3">
            <h2 className="eyebrow text-gold">Visit &amp; chat</h2>
            <WhatsAppLink
              message={whatsappMessages.general}
              placement="footer"
              className="inline-flex items-center gap-3 text-lg font-semibold hover:text-gold"
            >
              <WhatsAppIcon className="size-5" />
              {site.whatsapp.display}
            </WhatsAppLink>
            <a
              href={site.location.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-start gap-3 text-sm leading-relaxed text-deep-foreground/80 hover:text-gold"
            >
              <MapPin className="mt-0.5 size-5 shrink-0" aria-hidden />
              <span>
                Sleep Fit showroom, {site.location.streetAddress}, {site.location.city}, {site.location.region} {site.location.postalCode}
                <span className="block text-xs underline underline-offset-4">Open in Google Maps</span>
              </span>
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-deep-foreground/15 pt-6 text-xs text-deep-foreground/65 md:flex-row md:items-center md:justify-between">
          <p>&copy; {new Date().getFullYear()} Sleep Fit Mattresses. All rights reserved.</p>
          <p>Sleep Fit&trade; is a trademark of Sleep Fit Mattresses.</p>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({ title, className, children }: { title: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <h2 className="eyebrow mb-4 text-gold">{title}</h2>
      <ul className="flex flex-col gap-2.5">{children}</ul>
    </div>
  )
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-sm text-deep-foreground/80 transition-colors hover:text-gold">
        {children}
      </Link>
    </li>
  )
}
