/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: import.meta.dirname,
  poweredByHeader: false,
  images: {
    qualities: [75, 100],
  },
};

export default nextConfig;
