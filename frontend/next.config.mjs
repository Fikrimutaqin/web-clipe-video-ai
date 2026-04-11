/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'i.pravatar.cc',
      },
      {
         protocol: 'https',
         hostname: 'www.tiktok.com',
      },
      {
         protocol: 'https',
         hostname: 'www.instagram.com',
      },
      {
         protocol: 'https',
         hostname: 'www.youtube.com',
      }
    ],
  },
};

export default nextConfig;
