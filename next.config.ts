import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  // The footer displays the most recent website build date.
  env: {
    NEXT_PUBLIC_SITE_UPDATED_AT: new Date().toISOString()
  }
};

export default nextConfig;
