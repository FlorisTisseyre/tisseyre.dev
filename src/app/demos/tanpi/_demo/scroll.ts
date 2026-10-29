/*
 * `scrollIntoView` also scrolls `overflow: hidden` ancestors, which would slide the whole demo frame under
 * the site's bar. The demo scrolls only its own scroll areas (`[data-scroll]`).
 */
export function revealInScrollArea(el: HTMLElement, block: "center" | "start" = "center"): void {
  const area = el.closest<HTMLElement>("[data-scroll]");
  if (!area) return;
  const a = area.getBoundingClientRect();
  const e = el.getBoundingClientRect();
  const offset = block === "start" || e.height > a.height * 0.8 ? e.top - a.top - 12 : e.top - a.top - (a.height - e.height) / 2;
  area.scrollTo({ top: area.scrollTop + offset, behavior: "smooth" });
}
