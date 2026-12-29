function resolveSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, '')
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  return 'http://localhost:3000'
}

export const site = {
  name: 'Sleep Fit Mattresses',
  shortName: 'Sleep Fit',
  tagline: 'Every Morning Fresh Morning..!',
  description:
    'Premium mattresses, beautifully designed beds and customised sofas from our Hanamkonda showroom, serving Karimnagar and nearby cities. Chat with Sleep Fit on WhatsApp for models, sizes and sofa designs.',
  url: resolveSiteUrl(),
  logo: '/images/sleep-fit-mattresses-logo.png',
  ogImage: '/images/sleep-fit-premium-bedroom-hero.png',
  whatsapp: {
    display: '+91 77806 54896',
    e164: '+917780654896',
    number: '917780654896',
  },
  social: {
    instagram: 'https://www.instagram.com/sleepfit_mattress_sofa/',
    instagramHandle: '@sleepfit_mattress_sofa',
    facebook: 'https://www.facebook.com/profile.php?id=61598316051043',
    youtube: 'https://www.youtube.com/@sleepfit_mattress_sofa',
  },
  location: {
    city: 'Hanamkonda',
    region: 'Telangana',
    regionCode: 'TG',
    country: 'IN',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Prasanthinagar%2C%20beside%20Tejaswi%20High%20School%2C%20Waddepally%2C%20Hanamkonda%2C%20Telangana%20506004',
    streetAddress: 'Prasanthinagar, beside Tejaswi High School, Waddepally',
    postalCode: '506004',
    openingHours: process.env.NEXT_PUBLIC_BUSINESS_OPENING_HOURS ?? '',
  },
  analytics: {
    gaId: process.env.NEXT_PUBLIC_GA_ID ?? '',
    googleVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? '',
  },
} as const

export const whatsappMessages = {
  general: 'Hi Sleep Fit, I visited your website and would like to know more about your products.',
  mattress: 'Hi Sleep Fit, I am interested in your mattresses. Please share the available models and details.',
  sofa: 'Hi Sleep Fit, I want to customise a sofa. Please help me with designs, colours and sizes.',
  bed: 'Hi Sleep Fit, I am interested in your beds and cots. Please share the available designs and sizes.',
  accessories: 'Hi Sleep Fit, I would like to know about your pillows, cushions and sleep accessories.',
} as const

export function whatsappUrl(message: string = whatsappMessages.general) {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`
}

export function productMessage(name: string) {
  return `Hi Sleep Fit, I am interested in the ${name}. Please share sizes, availability and details.`
}

export function absoluteUrl(path = '/') {
  return `${site.url}${path.startsWith('/') ? path : `/${path}`}`
}

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/mattresses', label: 'Mattresses' },
  { href: '/beds', label: 'Beds' },
  { href: '/sofas', label: 'Sofas' },
  { href: '/accessories', label: 'Accessories' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
] as const

export const categories = {
  mattresses: {
    label: 'Mattresses',
    href: '/mattresses',
    message: whatsappMessages.mattress,
  },
  beds: { label: 'Beds & Cots', href: '/beds', message: whatsappMessages.bed },
  sofas: { label: 'Sofas', href: '/sofas', message: whatsappMessages.sofa },
  accessories: {
    label: 'Accessories',
    href: '/accessories',
    message: whatsappMessages.accessories,
  },
} as const

export type CategoryKey = keyof typeof categories
