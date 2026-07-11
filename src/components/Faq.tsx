export interface FaqEntry {
  q: string;
  a: string;
}

export interface FaqProps {
  items: FaqEntry[];
  /**
   * When true, items share a `name` so opening one closes the others
   * (native single-open accordion). Defaults to true.
   */
  exclusive?: boolean;
  /** Make the last item span both columns on wide screens. */
  lastItemWide?: boolean;
}

/**
 * Accordion of question/answer pairs, laid out in a responsive two-column grid.
 * Built on native `<details>`/`<summary>` with a rotating plus icon.
 */
export function Faq({ items, exclusive = true, lastItemWide = true }: FaqProps) {
  return (
    <div className="mx-auto grid max-w-5xl items-start gap-4 sm:grid-cols-2">
      {items.map((item, i) => {
        const wide = lastItemWide && i === items.length - 1;
        return (
          <details
            key={i}
            name={exclusive ? "faq" : undefined}
            className={
              "group rounded-lg border border-carbon-900/10 bg-clinic-50 shadow-sm transition open:border-cobalt-500/40" +
              (wide ? " sm:col-span-2" : "")
            }
          >
            <summary
              className="flex cursor-pointer list-none items-center justify-between gap-4 p-5
                         font-display text-base font-semibold text-carbon-900 sm:text-lg
                         [&::-webkit-details-marker]:hidden"
            >
              <span>{item.q}</span>
              <svg
                className="h-5 w-5 shrink-0 text-cobalt-500 transition-transform duration-300 group-open:rotate-45"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </summary>
            <p className="border-t border-carbon-900/10 px-5 pb-5 pt-4 text-sm leading-relaxed text-carbon-700/90">
              {item.a}
            </p>
          </details>
        );
      })}
    </div>
  );
}
