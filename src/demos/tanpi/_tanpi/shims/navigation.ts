"use client";

import { useSyncExternalStore } from "react";
import { getDemoPath, subscribeDemoPath } from "./nav";

/** Stand-in for `next/navigation`'s `usePathname`, over the demo's in-memory path. */
export function usePathname(): string {
  return useSyncExternalStore(subscribeDemoPath, getDemoPath, () => "/");
}
