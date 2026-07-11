import { Button } from "./Button";

export interface NavLink {
  name: string;
  href: string;
}

export const defaultLinks: NavLink[] = [
  { name: "Головна", href: "#" },
  { name: "Про нас", href: "#about" },
  { name: "Послуги та прайс", href: "#services" },
  { name: "Контакти", href: "#contacts" },
];

export interface SiteHeaderProps {
  brand?: string;
  /** Logo image URL. Falls back to a monogram tile when omitted. */
  logoSrc?: string;
  tagline?: string;
  links?: NavLink[];
  ctaLabel?: string;
  ctaHref?: string;
}

/**
 * Sticky, translucent top bar: logo + brand, optional tagline, desktop nav,
 * a primary CTA, and a burger button on small screens (presentational).
 */
export function SiteHeader({
  brand = "Apex Detailing",
  logoSrc,
  tagline = "Більше, ніж просто сервіс!",
  links = defaultLinks,
  ctaLabel = "Онлайн запис",
  ctaHref = "#contacts",
}: SiteHeaderProps) {
  return (
    <header
      className="sticky top-0 z-30 border-b border-carbon-900/10 bg-clinic-50/80
                 backdrop-blur-md supports-[backdrop-filter]:bg-clinic-50/70"
    >
      <div className="container-x flex items-center justify-between gap-4 py-3">
        <a href="#" className="flex shrink-0 items-center gap-3" aria-label={`${brand} — на головну`}>
          {logoSrc ? (
            <img src={logoSrc} alt={`Логотип ${brand}`} className="h-12 w-12 object-contain" />
          ) : (
            <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-cobalt-500 font-display text-lg font-bold text-white">
              A
            </span>
          )}
          <span className="hidden font-display text-base font-semibold text-carbon-900 sm:block">
            {brand}
          </span>
        </a>

        {tagline ? (
          <p className="hidden text-sm text-carbon-700/80 lg:block">{tagline}</p>
        ) : null}

        <div className="flex items-center gap-4">
          <nav className="hidden items-center gap-6 lg:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-carbon-700/90 transition hover:text-cobalt-600"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <Button href={ctaHref} className="hidden lg:inline-flex">
            {ctaLabel}
          </Button>

          <button
            type="button"
            aria-label="Відкрити меню"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-carbon-900/15 text-carbon-900 lg:hidden"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
