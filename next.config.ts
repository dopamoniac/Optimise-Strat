import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  images: {
    qualities: [75, 85, 90],
  },
  allowedDevOrigins: [
    "preview-chat-ea93a434-4093-49ad-be5b-54bb0af428e6.space-z.ai",
    "*.space-z.ai",
  ],
};

export default nextConfig;
