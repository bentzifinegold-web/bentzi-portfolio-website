/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: '/making', destination: '/more', permanent: true },
      { source: '/making/:path*', destination: '/more/:path*', permanent: true },
      // Old pages, kept in the repo (sTOOL lives in app/projects) but not shown.
      // Temporary redirects so the URLs can be reused later without browser caching.
      { source: '/projects', destination: '/', permanent: false },
      { source: '/projects/:id', destination: '/', permanent: false },
      { source: '/contact', destination: '/about', permanent: false },
    ]
  },
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000',
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
      },
    ],
  },
}

module.exports = nextConfig
