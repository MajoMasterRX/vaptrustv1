import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "vaptrust.com",
      },
            {
        protocol: "http",
        hostname: "localhost",
      },
      {
        protocol: "http",
        hostname: "vaptrust",
      },
    ],
  },
};

export default nextConfig;
