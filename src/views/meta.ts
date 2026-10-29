import type { Metadata } from "next";
import { alternates, type Lang } from "@/i18n/config";

/** A page's metadata in a language: canonical in that language, hreflang for both (unless `extra` says otherwise). */
export function pageMetadata(lang: Lang, path: string, extra: Metadata = {}): Metadata {
  return { alternates: alternates(lang, path), ...extra };
}
