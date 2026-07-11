import clsx from "clsx";

export interface SectionHeadingProps {
  /** Small uppercase kicker above the title (e.g. "FAQ", "Про нас"). */
  eyebrow?: string;
  /** Main heading text. */
  title: string;
  /** Optional supporting paragraph below the title. */
  description?: string;
  align?: "center" | "left";
  className?: string;
}

/**
 * Standard section header: eyebrow + title (+ optional description).
 * Pairs the `.section-eyebrow` and `.section-title` component classes.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={clsx(
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl text-left",
        className,
      )}
    >
      {eyebrow ? <p className="section-eyebrow">{eyebrow}</p> : null}
      <h2 className="section-title mt-3">{title}</h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-carbon-700/80">{description}</p>
      ) : null}
    </div>
  );
}
