import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The legacy Vite/React-Router app still lives in pages/, App.jsx and
  // main.jsx. Limiting page extensions to ts/tsx keeps Next.js from
  // treating those .jsx files as routes (they import modules that no
  // longer exist, which broke the production build).
  // TODO: move the legacy app into a legacy/ folder and drop this.
  pageExtensions: ["ts", "tsx"],
};

export default nextConfig;
