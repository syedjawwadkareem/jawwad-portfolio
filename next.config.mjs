/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  images: { deviceSizes: [640, 996, 1254] },
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'X-Frame-Options', value: 'DENY' },
      ],
    }, {
      source: '/Jawwad-Kareem-Resume.pdf',
      headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
    }]
  },
}
export default nextConfig
