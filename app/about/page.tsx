import Image from 'next/image'
import Link from 'next/link'
import { Breadcrumbs } from '@/components/site/breadcrumbs'
import { SectionHeading, WhatsAppCta } from '@/components/site/blocks'
import { Reveal } from '@/components/site/reveal'
import { pageMetadata } from '@/lib/seo'
import { site, whatsappMessages } from '@/lib/site'
import { buttonStyles } from '@/lib/styles'

export const metadata = pageMetadata({
  title: 'About Sleep Fit Mattresses – Hanamkonda',
  description:
    'Sleep Fit Mattresses in Hanamkonda serves customers in Karimnagar with quality mattresses, contemporary beds and customised sofa solutions. Every Morning Fresh Morning.',
  path: '/about',
  image: '/images/sleep-fit-fresh-morning-lifestyle.png',
  absoluteTitle: true,
})

const pillars = [
  { title: 'Product philosophy', text: 'We believe the right mattress depends on the person, not the label. That is why we offer six mattress families — so you can match support and feel to how you actually sleep.' },
  { title: 'Customer-first approach', text: 'We would rather you lie down on three mattresses and leave sure than buy one in a hurry. Ask us anything on WhatsApp before, during and after your visit.' },
  { title: 'Quality and comfort', text: 'From the support core of a mattress to the stitching on a sofa, we care about the details you feel every day.' },
]

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-10 md:px-8 md:py-16">
        <Breadcrumbs items={[{ name: 'About', href: '/about' }]} />
        <div className="mt-10 grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <SectionHeading
            as="h1"
            eyebrow="About Sleep Fit"
            title={
              <>
                Better Sleep. <span className="text-primary">Better Living.</span>
              </>
            }
            intro="Sleep Fit Mattresses is based in Hanamkonda and serves Karimnagar too. We focus on one simple idea: when you sleep well, every morning feels fresh. We bring together comfortable mattresses, contemporary beds and sofas customised around your home."
          />
          <Reveal className="flex justify-center">
            <Image src={site.logo} alt="Sleep Fit Mattresses logo" width={360} height={360} className="size-64 rounded-full md:size-80" />
          </Reveal>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-4 px-4 md:grid-cols-3 md:px-8">
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl md:col-span-2 md:aspect-auto md:min-h-[28rem]">
          <Image src="/images/sleep-fit-fresh-morning-lifestyle.png" alt="Person waking up refreshed in a bright bedroom" fill sizes="(min-width: 768px) 66vw, 100vw" className="object-cover" />
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
          <Image src="/images/sleep-fit-sofa-craftsmanship.png" alt="Close-up of sofa upholstery being finished by hand" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-28">
        <SectionHeading eyebrow="What we stand for" title="Comfort you can feel, choices you can trust" />
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08} className="flex flex-col gap-3 border-t-2 border-gold pt-6">
              <h3 className="text-xl font-bold">{p.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{p.text}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-14 flex flex-wrap gap-3">
          <Link href="/mattresses" className={buttonStyles('primary', 'lg')}>
            Explore mattresses
          </Link>
          <Link href="/sofas#customise" className={buttonStyles('outline', 'lg')}>
            Customise a sofa
          </Link>
        </div>
      </section>

      <WhatsAppCta title="Come and say hello" text="Visit our Hanamkonda showroom or message us on WhatsApp — we are happy to help." message={whatsappMessages.general} placement="about" />
    </>
  )
}
