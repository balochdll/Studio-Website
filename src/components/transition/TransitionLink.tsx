"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";
import { useTransition } from "./TransitionProvider";

type Props = Omit<ComponentProps<typeof Link>, "href"> & { href: string; color?: string };

/** Drop-in for next/link that plays the page wipe before navigating. */
export function TransitionLink({ href, color, onClick, children, ...rest }: Props) {
  const { go } = useTransition();

  function handle(e: MouseEvent<HTMLAnchorElement>) {
    onClick?.(e);
    if (href.startsWith("#") || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    go(href, color);
  }

  return (
    <Link href={href} onClick={handle} {...rest}>
      {children}
    </Link>
  );
}
