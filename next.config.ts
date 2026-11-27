import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  async redirects() {
    return [{ source: "/projects", destination: "/work", permanent: true }];
  },
};

export default nextConfig;
