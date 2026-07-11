import clsx from "clsx";
import type { ReactNode } from "react";

export type ButtonVariant = "primary" | "outline" | "ghost";

const variantClass: Record<ButtonVariant, string> = {
  primary: "btn-primary",
  outline: "btn-outline",
  ghost: "btn-ghost",
};

export interface ButtonProps {
  /** Visual style. `outline` is meant for use over dark/hero backgrounds. */
  variant?: ButtonVariant;
  /** Renders an `<a>` when set, otherwise a `<button>`. */
  href?: string;
  /** Button label / content. */
  children: ReactNode;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  target?: string;
  rel?: string;
  onClick?: () => void;
  className?: string;
  "aria-label"?: string;
}

/**
 * Primary call-to-action control of the design system.
 * Uses the `.btn-*` component classes (primary / outline / ghost).
 */
export function Button({
  variant = "primary",
  href,
  children,
  type = "button",
  disabled,
  target,
  rel,
  onClick,
  className,
  ...rest
}: ButtonProps) {
  const cls = clsx(variantClass[variant], className);

  if (href !== undefined) {
    return (
      <a href={href} target={target} rel={rel} onClick={onClick} className={cls} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} disabled={disabled} onClick={onClick} className={cls} {...rest}>
      {children}
    </button>
  );
}
