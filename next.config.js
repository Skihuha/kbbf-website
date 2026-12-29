/** @type {import('next').NextConfig} */
const nextConfig = {
  // The blood mobilisation system runs on Render and appears here under /bms
  async rewrites() {
    const bms = 'https://kbbf-bms.onrender.com';
    return [
      { source: '/bms', destination: `${bms}/bms` },
      { source: '/bms/:path*', destination: `${bms}/bms/:path*` },
    ];
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

module.exports = nextConfig;
