import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "framerusercontent.com" },
    ],
  },
  // The house page used to live at /villas/coral-island-house. It is now the
  // home page, so send old links (and the old /villas path) to /.
  async redirects() {
    return [
      { source: "/villas/coral-island-house", destination: "/", permanent: true },
      { source: "/villas", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
