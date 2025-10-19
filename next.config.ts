import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  output: 'export',
  distDir: 'dist',
  trailingSlash: true, // Adiciona uma barra no final das URLs (ex: /courses/1/)
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https,"hostname":"picsum.photos","port":"","pathname":"/**"},{protocol:"https","hostname":"i.imgur.com","port":"","pathname":"/**"},{"protocol":"https","hostname":"imgur.com","port":"","pathname":"/**"}],}}
;
export default nextConfig;
