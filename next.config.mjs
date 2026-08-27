/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async rewrites() {
    return [
      {
        source: "/og-image.png",
        destination: "/opengraph-image",
      },
    ];
  },
};

export default nextConfig;
