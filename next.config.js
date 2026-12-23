/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true
  },
  // Второй домен отдавал полную копию сайта: ведём на основной.
  async redirects() {
    return [
      {
        source: '/:path((?!api/).*)',
        has: [{ type: 'host', value: '(www\\.)?stellatajikistan\\.com' }],
        destination: 'https://laserstella.com/:path',
        permanent: true
      }
    ];
  },
  allowedDevOrigins: [
    '*.replit.dev',
    '*.worf.replit.dev',
    '*.repl.co',
    '*.replit.app',
    '127.0.0.1',
  ]
};

module.exports = nextConfig;
