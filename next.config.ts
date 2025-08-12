import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'cdn.builder.io',
        port: '',
        pathname: '/**',
      },
    ],
  },
  experimental: {
    allowedDevOrigins: [
      '3540ab14f5a7402ca2b3d1f36df544d2-1013c7b681e84337ac8b3f489.fly.dev',
      'localhost:3000',
      '127.0.0.1:3000',
      '172.19.4.106:3000',
    ],
  },
};

export default nextConfig;
