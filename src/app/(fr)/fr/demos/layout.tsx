// French route; its twin src/app/(en)/demos/layout.tsx is the same file in English (next.config.ts checks the two trees match).
import type { ReactNode } from "react";
import { DemosLayout } from "@/views/demos";

export default function Layout({ children }: { children: ReactNode }) {
  return <DemosLayout lang="fr">{children}</DemosLayout>;
}
