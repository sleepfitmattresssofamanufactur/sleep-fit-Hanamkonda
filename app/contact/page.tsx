import { MapPin } from 'lucide-react'
import { Breadcrumbs } from '@/components/site/breadcrumbs'
import { SectionHeading } from '@/components/site/blocks'
import { FacebookIcon, InstagramIcon, WhatsAppIcon, YouTubeIcon } from '@/components/site/brand-icons'
import { WhatsAppLink } from '@/components/site/whatsapp-link'
import { pageMetadata } from '@/lib/seo'
import { site, whatsappMessages } from '@/lib/site'
import { buttonStyles } from '@/lib/styles'

export const metadata = pageMetadata({
  title: `Contact Sleep Fit Mattresses – ${site.location.city} Showroom`,
  description: `Chat with Sleep Fit on WhatsApp at ${site.whatsapp.display} or visit our showroom at ${site.location.streetAddress}, ${site.location.city}, ${site.location.region} ${site.location.postalCode}. Directions on Google Maps.`,
  path: '/contact',
  absoluteTitle: true,
})

const quick = [
  { label: 'Mattresses', message: whatsappMessages.mattress },
  { label: 'Custom sofa', message: whatsappMessages.sofa },
  { label: 'Beds & cots', message: whatsappMessages.bed },
  { label: 'Accessories', message: whatsappMessages.accessories },
]

const socials = [
  { href: site.social.instagram, label: 'Instagram', handle: site.social.instagramHandle, Icon: InstagramIcon },
  { href: site.social.facebook, label: 'Facebook', handle: 'Sleep Fit Mattresses', Icon: FacebookIcon },
  { href: site.social.youtube, label: 'YouTube', handle: '@sleepfit_mattress_sofa', Icon: YouTubeIcon },
]

export default function ContactPage() {
  const { location } = site
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-8 md:py-16">
      <Breadcrumbs items={[{ name: 'Contact', href: '/contact' }]} />
      <SectionHeading as="h1" eyebrow="Contact" title="Talk to us on WhatsApp" intro="The quickest way to reach Sleep Fit. Ask about models, sizes, sofa designs or directions to our showroom." className="mt-8" />

      <div className="mt-12 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <section aria-labelledby="wa" className="flex flex-col gap-8 rounded-3xl bg-deep p-8 text-deep-foreground md:p-12">
          <div className="flex flex-col gap-3">
            <p id="wa" className="eyebrow text-gold">WhatsApp</p>
            <a href={`https://wa.me/${site.whatsapp.number}`} target="_blank" rel="noopener noreferrer" className="font-heading text-3xl font-bold md:text-5xl hover:text-gold">
              {site.whatsapp.display}
            </a>
          </div>
          <WhatsAppLink message={whatsappMessages.general} placement="contact-main" className={buttonStyles('gold', 'lg', 'self-start')}>
            <WhatsAppIcon className="size-5" />
            Start a chat
          </WhatsAppLink>
          <div className="flex flex-col gap-3">
            <p className="text-sm text-deep-foreground/75">Or start with a topic:</p>
            <ul className="flex flex-wrap gap-2">
              {quick.map((q) => (
                <li key={q.label}>
                  <WhatsAppLink
                    message={q.message}
                    placement="contact-topic"
                    item={q.label}
                    className="inline-flex rounded-full border border-ivory/30 px-4 py-2 text-sm hover:border-gold hover:text-gold"
                  >
                    {q.label}
                  </WhatsAppLink>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="showroom" className="flex flex-col gap-6 rounded-3xl bg-card p-8 md:p-10">
          <MapPin className="size-8 text-primary" aria-hidden />
          <div className="flex flex-col gap-2">
            <h2 id="showroom" className="text-2xl font-bold">Showroom</h2>
            <address className="not-italic leading-relaxed text-muted-foreground">
              {location.streetAddress && (
                <>
                  {location.streetAddress}
                  <br />
                </>
              )}
              {location.city}, {location.region}
              {location.postalCode && ` ${location.postalCode}`}
            </address>
            {location.openingHours && <p className="text-sm text-muted-foreground">Hours: {location.openingHours}</p>}
          </div>
          <a href={location.mapsUrl} target="_blank" rel="noopener noreferrer" className={buttonStyles('primary', 'md', 'self-start')}>
            <MapPin className="size-4" />
            Open in Google Maps
          </a>
          <p className="text-xs text-muted-foreground">Please message us on WhatsApp to confirm directions before visiting.</p>
        </section>
      </div>

      <section aria-labelledby="social" className="mt-6 rounded-3xl bg-card p-8 md:p-10">
        <h2 id="social" className="text-2xl font-bold">Follow Sleep Fit</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3">
          {socials.map(({ href, label, handle, Icon }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl border border-border p-5 transition-colors hover:border-primary">
                <Icon className="size-6 text-primary" />
                <span className="flex flex-col">
                  <span className="font-heading font-semibold">{label}</span>
                  <span className="text-sm text-muted-foreground">{handle}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
