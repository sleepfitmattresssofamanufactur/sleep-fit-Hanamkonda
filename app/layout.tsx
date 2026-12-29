import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Montserrat } from 'next/font/google'
import { SiteHeader } from '@/components/site/site-header'
import { SiteFooter } from '@/components/site/site-footer'
import { WhatsAppFloat } from '@/components/site/whatsapp-float'
import { JsonLd } from '@/components/site/json-ld'
import { GoogleAnalytics } from '@/components/site/google-analytics'
import { localBusinessSchema, organizationSchema, websiteSchema } from '@/lib/schema'
import { site } from '@/lib/site'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  weight: ['500', '600', '700', '800'],
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Sleep Fit Mattresses – Beds & Sofas in Hanamkonda, Serving Karimnagar',
    template: '%s',
  },
  description: site.description,
  applicationName: site.name,
  generator: 'v0.app',
  keywords: [
    'mattress shop in Karimnagar',
    'best mattress in Karimnagar',
    'bed shop in Karimnagar',
    'sofa shop in Karimnagar',
    'custom sofa in Karimnagar',
    'mattress shop in Hanamkonda',
    'bed shop in Hanamkonda',
    'sofa shop in Hanamkonda',
    'Prasanthinagar Hanamkonda 506004',
    'orthopedic mattress',
    'L-shaped sofa',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    siteName: site.name,
    locale: 'en_IN',
    type: 'website',
    images: [{ url: site.ogImage, alt: 'Premium bedroom with a Sleep Fit upholstered bed and mattress' }],
  },
  icons: { icon: site.logo, apple: site.logo },
  robots: { index: true, follow: true },
  ...(site.analytics.googleVerification
    ? { verification: { google: site.analytics.googleVerification } }
    : {}),
}

export const viewport: Viewport = {
  themeColor: '#07552D',
  colorScheme: 'light',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${montserrat.variable} bg-background`}>
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <WhatsAppFloat />
        <JsonLd data={[organizationSchema(), localBusinessSchema(), websiteSchema()]} />
        <GoogleAnalytics />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
