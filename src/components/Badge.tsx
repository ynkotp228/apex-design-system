import clsx from "clsx";
import type { ReactNode } from "react";

export interface BadgeProps {
  children: ReactNode;
  className?: string;
}

/**
 * Small pill used for metadata such as a service duration ("~4 год").
 */
export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full bg-clinic-200 px-2.5 py-0.5 text-xs font-medium text-carbon-700",
        className,
      )}
    >
      {children}
    </span>
  );
}
