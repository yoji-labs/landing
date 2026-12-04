import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The demos section was replaced by the Pantry page; keep old links alive.
      { source: "/demos", destination: "/pantry", permanent: true },
      { source: "/demos/:slug", destination: "/pantry", permanent: true },
    ];
  },
};

export default nextConfig;
