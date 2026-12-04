import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/ForestFlow",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
