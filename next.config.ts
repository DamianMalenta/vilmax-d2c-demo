import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1", "localhost", "192.168.8.59", "100.121.129.35", "10.194.151.55"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "cdn.coverr.co",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "serverless-api-storage.runcomfy.net",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
