import { CollectionPage } from '@/components/site/collection-page'
import { getProducts } from '@/lib/cms'
import { pageMetadata } from '@/lib/seo'
import { categories } from '@/lib/site'

export const metadata = pageMetadata({
  title: 'Premium Beds & Cots in Karimnagar – Sleep Fit',
  description:
    'Modern, upholstered, wooden and hydraulic storage beds in Queen and King sizes, plus custom bedroom furniture. Serving Karimnagar from our Hanamkonda showroom or ask on WhatsApp.',
  path: '/beds',
  image: '/images/sleep-fit-upholstered-king-bed.png',
  absoluteTitle: true,
})

export default async function BedsPage() {
  const products = await getProducts('beds')
  return (
    <CollectionPage
      crumb={{ name: 'Beds & Cots', href: '/beds' }}
      eyebrow="Beds & cots"
      title="Premium beds and cots in Karimnagar"
      intro="Modern, upholstered, wooden and storage beds in Queen and King sizes — and custom bedroom furniture planned around your room."
      image="/images/sleep-fit-upholstered-king-bed.png"
      imageAlt="Sleep Fit upholstered king bed in a warm bedroom"
      products={products}
      message={categories.beds.message}
      placement="beds"
      faqs={[
        { q: 'Do you have storage beds?', a: 'Yes. Our hydraulic storage bed lifts to give you full under-bed storage — ideal for smaller rooms.' },
        { q: 'Can I get a bed made to my room size?', a: 'Share your room measurements and reference photos on WhatsApp and we will discuss custom bedroom furniture options.' },
      ]}
      localLinks={[
        { href: '/bed-shop-karimnagar', label: 'Bed shop in Karimnagar' },
        { href: '/mattress-shop-hanamkonda', label: 'Hanamkonda showroom details' },
      ]}
      cta={{ title: 'Planning a new bedroom?', text: 'Send us your room size and style and we will suggest beds and matching mattresses.' }}
    />
  )
}
