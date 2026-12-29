import type { Metadata } from 'next'
import { site } from '@/lib/site'

export function pageMetadata({
  title,
  description,
  path,
  image = site.ogImage,
  type = 'website',
  absoluteTitle = false,
}: {
  title: string
  description: string
  path: string
  image?: string
  type?: 'website' | 'article'
  absoluteTitle?: boolean
}): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      type,
      locale: 'en_IN',
      images: [{ url: image, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  }
}
