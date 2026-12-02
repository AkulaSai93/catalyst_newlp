import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Sample assets are referenced from the existing Catalyst properties for now.
    // Swap for the CMS/media host once the backend is in place.
    remotePatterns: [
      { protocol: "https", hostname: "sot.upgrad.com" },
      { protocol: "https", hostname: "engagement-session-for-catalyst.vercel.app" },
      { protocol: "https", hostname: "upload.wikimedia.org" },
    ],
  },
};

export default nextConfig;
