import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  basePath: process.env.NODE_ENV === 'production' ? '/amber-portfolio' : '',
  assetPrefix: process.env.NODE_ENV === 'production' ? '/amber-portfolio/' : undefined,
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;
