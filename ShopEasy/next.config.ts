import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: [
      "www.machines.com.my",
      "sonyworld.ma",
      "www.boutika.co.ma",
      "magimag.ma",
      "m3.ngt.ma",
      "encrypted-tbn0.gstatic.com",
      "encrypted-tbn0.gstatic.com",
      "www.ultrapc.ma",
      "www.ultrapc.ma",
    ],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.machines.com.my",
      },
      {
        protocol: "https",
        hostname: "magimag.ma",
      },
    ],
  },
};

export default nextConfig;
