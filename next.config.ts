import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Set NEXT_STANDALONE=true for Docker / VPS Node hosting; Vercel uses standard Next.js output.
  ...(process.env.NEXT_STANDALONE === 'true' ? { output: 'standalone' as const } : {}),
};

export default nextConfig;
