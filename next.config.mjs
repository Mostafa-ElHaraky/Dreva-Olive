/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',  // This enables static HTML export
  images: {
    unoptimized: true, // Required for static export
  },
  trailingSlash: true, // Helps with routing on static hosting
};

export default nextConfig;