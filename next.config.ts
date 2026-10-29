import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  async redirects() {
    return [
      { source: "/cases", destination: "/work", permanent: true },
      { source: "/cases/:slug", destination: "/work/:slug", permanent: true },
      { source: "/demos", destination: "/#demos", permanent: false },
      { source: "/about", destination: "/cv", permanent: false },
    ];
  },
};

// Plugins are named by string so they work under Turbopack.
const withMDX = createMDX({
  options: { remarkPlugins: ["remark-gfm"] },
});

export default withMDX(nextConfig);
