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

// Every route exists in both languages: src/app/(en)/<path> and its twin src/app/(fr)/fr/<path>.
const routeFiles = (dir: string) =>
  readdirSync(join(process.cwd(), dir), { recursive: true, withFileTypes: true })
    .filter((e) => e.isFile())
    .map((e) => relative(join(process.cwd(), dir), join(e.parentPath, e.name)))
    .sort();
const [enRoutes, frRoutes] = [routeFiles("src/app/(en)"), routeFiles("src/app/(fr)/fr")];
const unpaired = [
  ...enRoutes.filter((f) => !frRoutes.includes(f)).map((f) => `src/app/(fr)/fr/${f}`),
  ...frRoutes.filter((f) => !enRoutes.includes(f)).map((f) => `src/app/(en)/${f}`),
];
if (unpaired.length) {
  throw new Error(`Routes without their twin in the other language, missing: ${unpaired.join(", ")}`);
}

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  // Baked in at build time, so `yarn start` serves what `SHOW_UNCLEARED=1 yarn build` decided.
  env: { SHOW_UNCLEARED: process.env.SHOW_UNCLEARED ?? "" },
  // Two root layouts (one per language): a URL no route matches gets src/app/global-not-found.tsx.
  experimental: { globalNotFound: true },
  async redirects() {
    return ["", "/fr"].flatMap((p) => [
      { source: `${p}/cases`, destination: `${p}/work`, permanent: true },
      { source: `${p}/cases/:slug`, destination: `${p}/work/:slug`, permanent: true },
      { source: `${p}/demos`, destination: `${p || "/"}#demos`, permanent: false },
      { source: `${p}/about`, destination: `${p}/cv`, permanent: false },
    ]);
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
