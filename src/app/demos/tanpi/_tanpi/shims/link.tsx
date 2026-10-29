"use client";

import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";
import { navigateDemo } from "./nav";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { href: string; children?: ReactNode; prefetch?: boolean };

/** Stand-in for `next/link`: tanpi's links move the demo's in-memory path instead of the page. */
export default function Link({ href, onClick, children, prefetch, ...rest }: Props) {
  void prefetch;
  return (
    <a
      href={`#${href}`}
      onClick={(e: MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        onClick?.(e);
        navigateDemo(href);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
