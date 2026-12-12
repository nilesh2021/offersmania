import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Dating moved from /dating/* to the site root.
      { source: "/dating", destination: "/", permanent: true },
      { source: "/dating/:path*", destination: "/:path*", permanent: true },
      // Retired AI / software / blog verticals now land on the adult dating hub.
      { source: "/ai", destination: "/", permanent: true },
      { source: "/ai/:path*", destination: "/", permanent: true },
      { source: "/software", destination: "/", permanent: true },
      { source: "/software/:path*", destination: "/", permanent: true },
      { source: "/blog", destination: "/", permanent: true },
      { source: "/blog/:path*", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
