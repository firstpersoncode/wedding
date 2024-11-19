/** @type {import('next').NextConfig} */
const nextConfig = {
  // output: process.env.NODE_ENV === 'production' ? 'export' : undefined,
  reactStrictMode: false,
  images: {
    unoptimized: true,
  },

  experimental: {
    // scrollRestoration: true,
    serverSourceMaps: false,
    webpackMemoryOptimizations: true,
    workerThreads: false,
  },
};

export default nextConfig;
