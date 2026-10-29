import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Floris Tisseyre, product engineer: product engineering, multiplied.";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({ kicker: "Floris Tisseyre · Product engineer", title: "Product engineering,", italic: "multiplied." });
}
