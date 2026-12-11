import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  output: 'standalone',
  transpilePackages: ['lucide-react'],
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.franzsinaga.com' }],
        destination: 'https://franzsinaga.com/:path*',
        permanent: true
      }
    ]
  }
}

export default nextConfig
