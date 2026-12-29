/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  outputFileTracingIncludes: { '/**': ['./.v0-cms/**/*.md'] },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ]
  },
  async redirects() {
    return [
      { source: '/home', destination: '/', permanent: true },
      { source: '/about-us', destination: '/about', permanent: true },
      { source: '/mattress', destination: '/mattresses', permanent: true },
      { source: '/cots', destination: '/beds', permanent: true },
      { source: '/sofa', destination: '/sofas', permanent: true },
      { source: '/contact-us', destination: '/contact', permanent: true },
      { source: '/products/:slug', destination: '/product/:slug', permanent: true },
    ]
  },
}

export default nextConfig
