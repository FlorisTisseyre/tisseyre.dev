import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "CV of Floris Tisseyre, product engineer.";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    kicker: "Curriculum vitae",
    title: "Floris Tisseyre",
    italic: "Software craft, augmented by AI.",
    lines: [
      { label: "Years in software", value: "20" },
      { label: "Crafting lead", value: "OCTO" },
      { label: "Plant IT budget", value: "€16M" },
      { label: "Now", value: "Agents" },
    ],
  });
}
