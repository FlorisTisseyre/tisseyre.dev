// English route; its twin src/app/(fr)/fr/demos/layout.tsx is the same file in French (next.config.ts checks the two trees match).
import type { ReactNode } from "react";
import { DemosLayout } from "@/views/demos";

export default function Layout({ children }: { children: ReactNode }) {
  return <DemosLayout lang="en">{children}</DemosLayout>;
}
