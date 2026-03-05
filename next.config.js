/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // In Next.js 14.0.0, this was named 'serverComponentsExternalPackages' 
    // and was located inside the 'experimental' object.
    serverComponentsExternalPackages: ["pdf-parse", "mammoth"],
  },
};

module.exports = nextConfig;
