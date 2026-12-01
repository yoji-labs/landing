import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // /demos became /work; the one real demo became the Drop Your Pantry product page.
      { source: "/demos", destination: "/work", permanent: true },
      { source: "/demos/kitchen-inventory", destination: "/pantry", permanent: true },
      { source: "/demos/:slug", destination: "/work", permanent: true },
    ];
  },
};

export default nextConfig;
