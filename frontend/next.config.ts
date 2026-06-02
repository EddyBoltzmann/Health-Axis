import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.137.176"],
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
