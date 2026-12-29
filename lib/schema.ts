import { absoluteUrl, site } from '@/lib/site'

const businessId = absoluteUrl('/#business')
const orgId = absoluteUrl('/#organization')

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': orgId,
    name: site.name,
    url: site.url,
    logo: absoluteUrl(site.logo),
    slogan: site.tagline,
    sameAs: [site.social.instagram, site.social.facebook, site.social.youtube],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: site.whatsapp.e164,
      contactType: 'customer service',
      areaServed: 'IN',
      availableLanguage: ['English', 'Telugu', 'Hindi'],
    },
  }
}

export function localBusinessSchema() {
  const { location } = site
  const address: Record<string, string> = {
    '@type': 'PostalAddress',
    addressLocality: location.city,
    addressRegion: location.region,
    addressCountry: location.country,
  }
  if (location.streetAddress) address.streetAddress = location.streetAddress
  if (location.postalCode) address.postalCode = location.postalCode

  return {
    '@context': 'https://schema.org',
    '@type': ['FurnitureStore', 'LocalBusiness'],
    '@id': businessId,
    name: site.name,
    url: site.url,
    image: absoluteUrl(site.ogImage),
    logo: absoluteUrl(site.logo),
    slogan: site.tagline,
    telephone: site.whatsapp.e164,
    address,
    hasMap: location.mapsUrl,
    ...(location.openingHours ? { openingHours: location.openingHours } : {}),
    areaServed: [
      { '@type': 'City', name: 'Karimnagar' },
      { '@type': 'City', name: 'Hanamkonda' },
      { '@type': 'City', name: 'Warangal' },
    ],
    parentOrganization: { '@id': orgId },
    sameAs: [site.social.instagram, site.social.facebook, site.social.youtube],
  }
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: site.name,
    url: site.url,
    publisher: { '@id': orgId },
    inLanguage: 'en-IN',
  }
}

export type Crumb = { name: string; href: string }

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.href),
    })),
  }
}

export function productSchema(p: {
  name: string
  description: string
  image: string
  slug: string
  category: string
  sizes: string[]
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    description: p.description,
    image: absoluteUrl(p.image),
    url: absoluteUrl(`/product/${p.slug}`),
    category: p.category,
    brand: { '@type': 'Brand', name: site.shortName },
    ...(p.sizes.length
      ? { additionalProperty: { '@type': 'PropertyValue', name: 'Available sizes', value: p.sizes.join(', ') } }
      : {}),
  }
}

export function blogPostingSchema(p: {
  title: string
  description?: string
  image?: string
  slug: string
  date?: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: p.title,
    description: p.description,
    image: p.image ? absoluteUrl(p.image) : undefined,
    url: absoluteUrl(`/blog/${p.slug}`),
    mainEntityOfPage: absoluteUrl(`/blog/${p.slug}`),
    datePublished: p.date,
    author: { '@type': 'Organization', name: site.name, url: site.url },
    publisher: { '@id': orgId },
  }
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}
