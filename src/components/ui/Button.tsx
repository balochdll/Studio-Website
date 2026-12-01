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
      <a href={href} className={cls}>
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
