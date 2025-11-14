import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "randomuser.me",
        port: "",
        pathname: "/api/portraits/**",
      },
      {
        protocol: "https",
        hostname: "your-bus-image-domain.com", // add your bus image domain here
        port: "",
        pathname: "/**", // allow all paths
      },
    ],
  },
};

export default nextConfig;
