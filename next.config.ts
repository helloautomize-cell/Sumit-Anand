import type { NextConfig } from "next";
const base = process.env.NEXT_PUBLIC_BASE ?? "";
const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  ...(base ? { assetPrefix: base } : {}),
};
export default config;
