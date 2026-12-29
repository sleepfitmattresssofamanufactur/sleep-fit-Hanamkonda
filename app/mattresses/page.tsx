import { CollectionPage } from '@/components/site/collection-page'
import { getProducts } from '@/lib/cms'
import { pageMetadata } from '@/lib/seo'
import { categories } from '@/lib/site'

export const metadata = pageMetadata({
  title: 'Best Mattresses in Karimnagar – Sleep Fit',
  description:
    'Shop orthopedic, memory foam, pocket spring, latex, cool gel and hybrid mattresses in Karimnagar. Single, Double, Queen and King sizes. Ask Sleep Fit on WhatsApp.',
  path: '/mattresses',
  image: '/images/sleep-fit-orthopedic-mattress-karimnagar.png',
  absoluteTitle: true,
})

export default async function MattressesPage() {
  const products = await getProducts('mattresses')
  return (
    <CollectionPage
      crumb={{ name: 'Mattresses', href: '/mattresses' }}
      eyebrow="Mattress collection"
      title="Best mattresses in Karimnagar, chosen for how you sleep"
      intro="Six mattress families — orthopedic, memory foam, pocket spring, latex, cool gel and hybrid — in Single, Double, Queen and King sizes."
      image="/images/sleep-fit-orthopedic-mattress-karimnagar.png"
      imageAlt="Sleep Fit orthopedic mattress in a calm bedroom"
      products={products}
      message={categories.mattresses.message}
      placement="mattresses"
      faqs={[
        { q: 'Which mattress is best for back pain?', a: 'Many people with back discomfort prefer the firm, even support of an orthopedic mattress. If you have a medical condition, ask your doctor first and then test options in our showroom.' },
        { q: 'What sizes are available?', a: 'Our mattresses come in Single, Double, Queen and King sizes. Send your cot measurements on WhatsApp and we will confirm the right size.' },
        { q: 'Which mattress sleeps coolest?', a: 'Cool gel and natural latex mattresses are designed to feel cooler than standard foam, and pocket springs allow more airflow.' },
      ]}
      localLinks={[
        { href: '/mattress-shop-karimnagar', label: 'Mattress shop in Karimnagar' },
        { href: '/best-mattress-karimnagar', label: 'Best mattress in Karimnagar' },
        { href: '/orthopedic-mattress-karimnagar', label: 'Orthopedic mattress in Karimnagar' },
        { href: '/memory-foam-mattress-telangana', label: 'Memory foam mattress in Telangana' },
        { href: '/mattress-shop-hanamkonda', label: 'Mattresses for Hanamkonda customers' },
      ]}
      cta={{ title: 'Not sure which mattress is right?', text: 'Tell us how you sleep and your cot size, and we will suggest a shortlist.' }}
    />
  )
}
