import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // next-mdx-remote is on Next's built-in serverExternalPackages list, so during
  // SSR its client <MDXRemote> would load the top-level node_modules React instead
  // of Next's bundled React, causing "Invalid hook call" / null `useState`.
  // Transpiling it forces it into the bundle so it shares Next's React.
  transpilePackages: ["next-mdx-remote"],
  // The local dev setup serves the app at https://developer-portal.test:7443 (via
  // Homeport). Next.js 16 blocks dev-only resources (HMR, etc.) from origins other
  // than localhost, which stops the page from hydrating, so allow that host.
  allowedDevOrigins: ["developer-portal.test", "*.developer-portal.test"],
};

export default nextConfig;
