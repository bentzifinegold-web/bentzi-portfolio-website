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
      // Old project-detail URLs now point at the matching /work page.
      { source: '/projects/2', destination: '/work/ascent', permanent: false },
      { source: '/projects/3', destination: '/work/slipstream', permanent: false },
      { source: '/projects/4', destination: '/work/hitch', permanent: false },
      { source: '/projects/:id', destination: '/', permanent: false },
      { source: '/contact', destination: '/about', permanent: false },
    ]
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
