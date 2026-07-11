import clsx from "clsx";
import { Badge } from "./Badge";

export interface ServiceCardProps {
  title: string;
  /** Image URL for the service photo. */
  imageSrc?: string;
  imageAlt?: string;
  /** Price label, e.g. "від 4 500 ₴". */
  price: string;
  /** Duration label shown as a pill, e.g. "~6 год". */
  duration: string;
  shortDesc: string;
  /** Bullet list of what is included, revealed when expanded. */
  features: string[];
  /** Mirror the layout (photo on the right). */
  reverse?: boolean;
  /** Start expanded. */
  defaultOpen?: boolean;
  id?: string;
}

/**
 * Expandable service/price card built on native `<details>`/`<summary>`.
 * Collapsed: photo, title, duration pill, short description and price.
 * Expanded: the full feature list.
 */
export function ServiceCard({
  title,
  imageSrc,
  imageAlt = "",
  price,
  duration,
  shortDesc,
  features,
  reverse = false,
  defaultOpen = false,
  id,
}: ServiceCardProps) {
  return (
    <details
      id={id}
      open={defaultOpen}
      className="group overflow-hidden rounded-lg border border-carbon-900/10 bg-clinic-50 shadow-sm
                 transition hover:border-cobalt-500/40 hover:shadow-md
                 open:border-cobalt-500/50 open:shadow-md"
    >
      <summary
        className="flex cursor-pointer list-none flex-col gap-5 p-4 sm:flex-row sm:items-center sm:gap-6 sm:p-5
                   [&::-webkit-details-marker]:hidden"
      >
        <div className={clsx("shrink-0", reverse && "sm:order-2")}>
          {imageSrc ? (
            <img
              loading="lazy"
              src={imageSrc}
              alt={imageAlt}
              className="h-48 w-full rounded-lg object-cover sm:h-40 sm:w-40"
            />
          ) : (
            <div className="h-48 w-full rounded-lg bg-gradient-to-br from-carbon-800 to-cobalt-700 sm:h-40 sm:w-40" />
          )}
        </div>

        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="font-display text-lg font-bold text-carbon-900 sm:text-xl">
                {title}
              </span>
              <Badge>{duration}</Badge>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-carbon-700/80">{shortDesc}</p>
          </div>

          <div className="flex shrink-0 items-center gap-3 sm:flex-col sm:items-end sm:gap-2">
            <span className="whitespace-nowrap font-display text-lg font-bold text-cobalt-600">
              {price}
            </span>
            <svg
              className="h-5 w-5 text-carbon-700/50 transition-transform duration-300 group-open:rotate-180"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>
        </div>
      </summary>

      <div className="border-t border-carbon-900/10 px-5 pb-6 pt-4 sm:px-6">
        <p className="text-sm font-semibold text-carbon-900">
          Що конкретно входить у вартість процесу:
        </p>
        <ul className="mt-3 space-y-2.5">
          {features.map((feature, i) => (
            <li key={i} className="flex gap-3 text-sm leading-relaxed text-carbon-700/90">
              <svg
                className="mt-0.5 h-4 w-4 shrink-0 text-cobalt-500"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </details>
  );
}
