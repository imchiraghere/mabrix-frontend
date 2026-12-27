/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  experimental: {
    optimizePackageImports: ["@animateicons/react"],
  },
  onDemandEntries: {
    maxInactiveAge: 60 * 60 * 1000,
    pagesBufferLength: 20,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 86400,
    dangerouslyAllowLocalIP: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
      {
        protocol: "http",
        hostname: "**",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
  async rewrites() {
    return [
      { source: "/services", destination: "/products" },
      { source: "/services/:slug", destination: "/products/:slug" },
      { source: "/industries", destination: "/schemes" },
      { source: "/industries/:slug", destination: "/schemes/:slug" },
      { source: "/case-studies", destination: "/portfolio" },
      { source: "/blog", destination: "/blogs" },
      { source: "/blog/:slug", destination: "/blogs/:slug" },
      { source: "/contact", destination: "/contact-us" },
    ];
  },
};

export default nextConfig;
