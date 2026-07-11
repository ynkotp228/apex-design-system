import type { ReactNode } from "react";
import { Button } from "./Button";

export interface HeroProps {
  /** Small uppercase kicker above the title. */
  eyebrow?: string;
  title: string;
  /** Larger lead line under the title. */
  subtitle?: string;
  /** Supporting paragraph. */
  description?: string;
  /** Background image URL. Falls back to a brand gradient when omitted. */
  imageSrc?: string;
  imageAlt?: string;
  /**
   * Action area. When omitted, a default primary + outline pair is shown.
   * Pass your own <Button/> elements to customize.
   */
  actions?: ReactNode;
}

/**
 * Full-bleed hero: background image with a diagonal dark gradient and
 * left-aligned white content (eyebrow, title, subtitle, description, actions).
 */
export function Hero({
  eyebrow,
  title,
  subtitle,
  description,
  imageSrc,
  imageAlt = "",
  actions,
}: HeroProps) {
  return (
    <section className="hero">
      {imageSrc ? (
        <div className="hero__bg">
          <img src={imageSrc} alt={imageAlt} />
        </div>
      ) : (
        <div className="hero__bg bg-gradient-to-br from-carbon-900 to-cobalt-700" />
      )}

      <div className="hero__content container-x py-24 sm:py-28">
        {eyebrow ? (
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-cobalt-100/90">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-5 max-w-2xl text-xl font-medium text-white/90 sm:text-2xl">{subtitle}</p>
        ) : null}
        {description ? (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            {description}
          </p>
        ) : null}
        <div className="mt-9 flex flex-col gap-4 sm:flex-row">
          {actions ?? (
            <>
              <Button>Онлайн запис</Button>
              <Button variant="outline">Послуги та прайс</Button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
