import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Let proxy.ts handle trailing slashes so /r1/ is a 302 to the card's destination,
  // not a permanent 308 to /r1 first.
  skipTrailingSlashRedirect: true,
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
