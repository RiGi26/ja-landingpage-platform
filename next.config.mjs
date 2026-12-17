/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: process.env.NODE_ENV === 'development'
    ? ['preview.tsx', 'tsx', 'ts', 'jsx', 'js']
    : ['tsx', 'ts', 'jsx', 'js'],
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
}

export default nextConfig
