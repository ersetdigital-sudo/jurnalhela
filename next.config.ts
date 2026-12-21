import type { NextConfig } from "next";

// `npm run export` bikin versi statis di folder out/ (bisa di-upload ke hosting mana aja).
const nextConfig: NextConfig = {
  output: process.env.STATIC_EXPORT ? "export" : undefined,
  images: { unoptimized: true },
  trailingSlash: !!process.env.STATIC_EXPORT,
};

export default nextConfig;
