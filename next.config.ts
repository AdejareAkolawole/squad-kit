import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: '/', destination: '/lineup', permanent: false },
    ];
  },
};

export default nextConfig;
