/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  async redirects() {
    return [{
      source: "/projects/simple-photo-gallery",
      destination: "/projects/simple-photo",
      permanent: true,
    }]
  },
  experimental: {
    externalDir: true,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "creafexlab.com",
      },
      {
        protocol: "https",
        hostname: "leoline.fun",
      },
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com",
      },
    ],
  },
  transpilePackages: ["chatbot-page"],
}

export default nextConfig
