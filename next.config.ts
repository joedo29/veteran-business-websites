import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    // Vercel's free plan counts every picture size it makes. Five widths cover phones to laptops;
    // Next.js offers 16 by default, and crawlers request them all.
    deviceSizes: [640, 1080, 1920],
    imageSizes: [256, 384],
  },
}

export default nextConfig
