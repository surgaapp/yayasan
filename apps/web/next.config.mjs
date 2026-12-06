/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@cahaya/ui', '@cahaya/types'],
  images: {
    remotePatterns: [
      { protocol: 'http', hostname: 'localhost' },
      { protocol: 'https', hostname: '**.cahayaaddaroin.or.id' },
      { protocol: 'https', hostname: 'cahayaaddaroin.or.id' },
    ],
  },
};
export default nextConfig;
