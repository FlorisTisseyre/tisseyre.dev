// French route; its twin src/app/(en)/opengraph-image.tsx is the same file in English (next.config.ts checks the two trees match).
import { dict } from "@/i18n";
import { homeOg, ogContentType, ogSize } from "@/views/og";

export const alt = dict("fr").og.home.alt;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return homeOg("fr");
}
