import type { NextConfig } from "next";
import { WIKI_DOMAIN } from "./lib/constants/wiki";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: WIKI_DOMAIN,
        pathname: '/w/**',
      },
      {
        protocol: 'https',
        hostname: WIKI_DOMAIN.replace('www.', ''),
        pathname: '/w/**',
      },
    ],
  },
};

export default nextConfig;
