import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets other devices on the local network load the dev server; no effect on production builds.
  allowedDevOrigins: ["192.168.0.100"],
  experimental: {
    viewTransition: true,
  },
};

export default nextConfig;
