import createMDX from "@next/mdx";
import type { NextConfig } from "next";
import { unclearedDemos } from "./src/lib/clearance";

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  // Baked in at build time, so `yarn start` serves what `SHOW_UNCLEARED=1 yarn build` decided.
  env: { SHOW_UNCLEARED: process.env.SHOW_UNCLEARED ?? "" },
  async redirects() {
    return [
      { source: "/cases", destination: "/work", permanent: true },
      { source: "/cases/:slug", destination: "/work/:slug", permanent: true },
      { source: "/demos", destination: "/#demos", permanent: false },
      { source: "/about", destination: "/cv", permanent: false },
    ];
  },
  async rewrites() {
    // An uncleared demo's static files (public/demos/<slug>/…) 404 like its page (src/lib/clearance.ts).
    return {
      beforeFiles: unclearedDemos().map((slug) => ({
        source: `/demos/${slug}/:path*`,
        destination: "/uncleared",
      })),
      afterFiles: [],
      fallback: [],
    };
  },
};

// Plugins are named by string so they work under Turbopack.
const withMDX = createMDX({
  options: { remarkPlugins: ["remark-gfm"] },
});

export default withMDX(nextConfig);
