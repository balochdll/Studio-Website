import type { ReactNode } from "react";
import { TransitionLink } from "@/components/transition/TransitionLink";

type Props = {
  href: string;
  variant?: "primary" | "secondary";
  children: ReactNode;
  className?: string;
};

export function Button({ href, variant = "primary", children, className = "" }: Props) {
  // Contact links and in-page anchors are plain links: no page wipe.
  const external = /^(mailto:|tel:|https?:|#)/.test(href);
  const cls = `btn btn-${variant} ${className}`;
  if (external) {
    return (
      // Another website (the booking calendar) opens in a new tab so the visitor keeps their place here.
      <a href={href} className={cls} {...(/^https?:/.test(href) ? { target: "_blank", rel: "noopener" } : {})}>
        {children}
      </a>
    );
  }
  return (
    <TransitionLink href={href} className={cls}>
      {children}
    </TransitionLink>
  );
}
