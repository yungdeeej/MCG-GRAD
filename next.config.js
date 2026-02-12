/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'mcgcollege.com',
      },
    ],
  },
};

module.exports = nextConfig;
