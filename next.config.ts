import createMDX from "@next/mdx";
import type { NextConfig } from "next";
import { readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { assetGates, unclearedPaths } from "./src/lib/clearance";

// Every image of public/images/ must sit in a folder classified in assetGates (src/lib/clearance.ts).
const imagesDir = join(process.cwd(), "public/images");
const unclassified = readdirSync(imagesDir, { recursive: true, withFileTypes: true })
  .filter((e) => e.isFile())
  .map((e) => `/${relative(join(process.cwd(), "public"), join(e.parentPath, e.name))}`)
  .filter((file) => !Object.keys(assetGates).some((dir) => file.startsWith(`${dir}/`)));
if (unclassified.length) {
  throw new Error(`Images outside the folders of assetGates (src/lib/clearance.ts): ${unclassified.join(", ")}`);
}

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
    // Uncleared demos (page and public/demos/<slug>/ files) and their pages' images 404 (src/lib/clearance.ts).
    return {
      beforeFiles: unclearedPaths().map((path) => ({
        source: `${path}/:file*`,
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
