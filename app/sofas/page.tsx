import Image from 'next/image'
import { CollectionPage } from '@/components/site/collection-page'
import { SectionHeading } from '@/components/site/blocks'
import { SofaCustomiser } from '@/components/sofa/sofa-customiser'
import { getProducts } from '@/lib/cms'
import { pageMetadata } from '@/lib/seo'
import { categories } from '@/lib/site'

export const metadata = pageMetadata({
  title: 'Custom Sofa Designs in Karimnagar – Sleep Fit',
  description:
    'L-shaped, U-shaped, sectional and luxury sofas customised to your fabric, colour and size. Design your sofa with Sleep Fit in about 30 minutes on WhatsApp.',
  path: '/sofas',
  image: '/images/sleep-fit-custom-l-shaped-sofa.png',
  absoluteTitle: true,
})

export default async function SofasPage() {
  const products = await getProducts('sofas')
  return (
    <CollectionPage
      crumb={{ name: 'Sofas', href: '/sofas' }}
      eyebrow="Custom sofa collection"
      title="Your Sofa. Your Style. Customised in Just 30 Minutes!"
      intro="L-shaped, U-shaped, sectional, modern fabric and luxury sofas — designed with you around your room, fabric and colour."
      image="/images/sleep-fit-custom-l-shaped-sofa.png"
      imageAlt="Custom L-shaped sofa by Sleep Fit in a modern living room"
      products={products}
      message={categories.sofas.message}
      placement="sofas"
      faqs={[
        { q: 'What does "customised in 30 minutes" mean?', a: 'It is the time for the design consultation — choosing the shape, fabric, colour and size with us. Manufacturing and delivery timelines are confirmed separately.' },
        { q: 'Can you make an L-shaped sofa to fit my corner?', a: 'Yes. Share both wall lengths and which side you want the chaise, and we will plan it around your room.' },
        { q: 'Can I see fabrics first?', a: 'Visit our Hanamkonda showroom to feel fabric options, or ask us to share swatches on WhatsApp.' },
      ]}
      localLinks={[
        { href: '/custom-sofa-karimnagar', label: 'Custom sofa in Karimnagar' },
        { href: '/sofa-shop-karimnagar', label: 'Sofa shop in Karimnagar' },
        { href: '/mattress-shop-hanamkonda', label: 'Hanamkonda showroom details' },
      ]}
      cta={{ title: 'Have a sofa in mind?', text: 'Send a photo of your room or a design you like and we will help you customise it.' }}
    >
      <section id="customise" className="scroll-mt-24 bg-muted">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-20 md:px-8 md:py-24">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end">
            <SectionHeading
              eyebrow="Sofa customiser"
              title="Design your sofa, then send it to us on WhatsApp"
              intro="Pick your preferences below. We will open WhatsApp with your choices filled in, so we can continue the conversation."
            />
            <div className="relative hidden aspect-[16/9] overflow-hidden rounded-2xl lg:block">
              <Image src="/images/sleep-fit-sofa-fabric-swatches.png" alt="Sofa fabric swatches in green, gold and neutral tones" fill sizes="40vw" className="object-cover" />
            </div>
          </div>
          <SofaCustomiser />
        </div>
      </section>
    </CollectionPage>
  )
}
