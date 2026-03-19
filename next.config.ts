import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      '@': path.resolve(__dirname, './app'),
    };
    return config;
  },
  turbopack: {
    resolveAlias: {
      '@': path.resolve(__dirname, './app'),
    },
  },
};

export default nextConfig;
