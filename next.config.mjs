/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: the whole site becomes plain files in /out.
  // Vercel serves it from the free tier with no server running.
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
