/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    domains: ['images.unsplash.com', 'i.imgur.com'],
  },
  reactStrictMode: true,
};

export default nextConfig;
