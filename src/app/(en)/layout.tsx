// English route; its twin src/app/(fr)/fr/layout.tsx is the same file in French (next.config.ts checks the two trees match).
import type { ReactNode } from "react";
import { RootLayout, rootMetadata, viewport as rootViewport } from "@/views/root";

export const metadata = rootMetadata("en");
export const viewport = rootViewport;

export default function Layout({ children }: { children: ReactNode }) {
  return <RootLayout lang="en">{children}</RootLayout>;
}
