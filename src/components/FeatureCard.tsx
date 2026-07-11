export interface FeatureCardProps {
  title: string;
  description: string;
  /** Background image URL. Falls back to a brand gradient when omitted. */
  imageSrc?: string;
  imageAlt?: string;
}

/**
 * Tall image card with a dark gradient overlay and title + description
 * pinned to the bottom. Used in the "Why our services" grid.
 */
export function FeatureCard({ title, description, imageSrc, imageAlt = "" }: FeatureCardProps) {
  return (
    <article
      className="group relative flex min-h-96 flex-col justify-end overflow-hidden
                 rounded-lg shadow-lg ring-1 ring-carbon-900/5 sm:min-h-[28rem]"
    >
      {imageSrc ? (
        <img
          src={imageSrc}
          alt={imageAlt}
          loading="lazy"
          className="media-bg transition-transform duration-700 ease-out group-hover:scale-105"
        />
      ) : (
        <div className="media-bg bg-gradient-to-br from-cobalt-700 to-carbon-900 transition-transform duration-700 ease-out group-hover:scale-105" />
      )}

      <div
        className="absolute inset-0 bg-gradient-to-t from-carbon-900/95 via-carbon-900/55 to-carbon-900/5"
        aria-hidden="true"
      />

      <div className="relative z-10 p-7 text-white sm:p-8">
        <h3 className="font-display text-2xl font-bold tracking-tight">{title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-white/85">{description}</p>
      </div>
    </article>
  );
}
