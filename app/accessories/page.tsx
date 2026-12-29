import { CollectionPage } from '@/components/site/collection-page'
import { getProducts } from '@/lib/cms'
import { pageMetadata } from '@/lib/seo'
import { categories } from '@/lib/site'

export const metadata = pageMetadata({
  title: 'Pillows & Sleep Accessories – Sleep Fit',
  description: 'Premium pillows, decorative cushions, waterproof mattress protectors and sleep essentials from Sleep Fit in Hanamkonda, serving Karimnagar.',
  path: '/accessories',
  image: '/images/sleep-fit-premium-pillows.png',
  absoluteTitle: true,
})

export default async function AccessoriesPage() {
  const products = await getProducts('accessories')
  return (
    <CollectionPage
      crumb={{ name: 'Accessories', href: '/accessories' }}
      eyebrow="Accessories"
      title="Pillows, cushions and sleep accessories"
      intro="The finishing touches that make every morning fresh — supportive pillows, decorative cushions, mattress protectors and sleep essentials."
      image="/images/sleep-fit-premium-pillows.png"
      imageAlt="Stack of soft Sleep Fit premium pillows"
      products={products}
      message={categories.accessories.message}
      placement="accessories"
      cta={{ title: 'Complete your bed', text: 'Ask us which pillow and protector suit your new mattress.' }}
    />
  )
}
