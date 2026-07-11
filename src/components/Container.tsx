import clsx from "clsx";
import type { ReactNode } from "react";

export interface ContainerProps {
  children: ReactNode;
  className?: string;
}

/**
 * Centered, max-width content wrapper (`.container-x`).
 * Wrap page sections in it to get the standard horizontal padding + max width.
 */
export function Container({ children, className }: ContainerProps) {
  return <div className={clsx("container-x", className)}>{children}</div>;
}
