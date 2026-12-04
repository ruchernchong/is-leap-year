import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  reactCompiler: true,
  cacheComponents: true,
  partialPrefetching: true,
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
  typedRoutes: true,
  experimental: {
    turbopackFileSystemCacheForDev: true,
    typedEnv: true,
    requestInsights: true,
    goRoutes: true,
  },
};

export default nextConfig;
