import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // next-mdx-remote is on Next's built-in serverExternalPackages list, so during
  // SSR its client <MDXRemote> would load the top-level node_modules React instead
  // of Next's bundled React, causing "Invalid hook call" / null `useState`.
  // Transpiling it forces it into the bundle so it shares Next's React.
  transpilePackages: ["next-mdx-remote"],
};

export default nextConfig;
