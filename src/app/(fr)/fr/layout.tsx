// French route; its twin src/app/(en)/layout.tsx is the same file in English (next.config.ts checks the two trees match).
import type { ReactNode } from "react";
import { RootLayout, rootMetadata, viewport as rootViewport } from "@/views/root";

export const metadata = rootMetadata("fr");
export const viewport = rootViewport;

export default function Layout({ children }: { children: ReactNode }) {
  return <RootLayout lang="fr">{children}</RootLayout>;
}
