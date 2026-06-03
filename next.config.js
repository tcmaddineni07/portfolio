/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone', // For production deployment
  images: {
    formats: ['image/webp', 'image/avif'],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
  },
  poweredByHeader: false,
  compress: true,
  generateBuildId: async () => {
    return 'portfolio-build-' + Date.now()
  },
  experimental: {
    // Enable server components if needed
    serverComponentsExternalPackages: [],
  },
}

module.exports = nextConfig