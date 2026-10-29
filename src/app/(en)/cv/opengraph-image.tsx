// English route; its twin src/app/(fr)/fr/cv/opengraph-image.tsx is the same file in French (next.config.ts checks the two trees match).
import { dict } from "@/i18n";
import { cvOg, ogContentType, ogSize } from "@/views/og";

export const alt = dict("en").og.cv.alt;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return cvOg("en");
}
