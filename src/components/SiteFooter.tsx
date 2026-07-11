import type { NavLink } from "./SiteHeader";
import { defaultLinks } from "./SiteHeader";

export interface SiteFooterProps {
  brand?: string;
  logoSrc?: string;
  description?: string;
  links?: NavLink[];
  phone?: string;
  phoneHref?: string;
  email?: string;
  address?: string;
  instagramHref?: string;
  facebookHref?: string;
  copyright?: string;
}

/**
 * Dark footer: brand column, navigation, and contacts + social buttons,
 * over three responsive columns with a copyright strip.
 */
export function SiteFooter({
  brand = "Apex Detailing",
  logoSrc,
  description = "Більше, ніж просто сервіс. Професійний детейлінг та захист авто у Львові.",
  links = defaultLinks,
  phone = "+38 (067) 123-45-98",
  phoneHref = "tel:+380671234598",
  email = "info@apexdetailing.lviv.ua",
  address = "м. Львів, вул. Кульпарківська, 226а",
  instagramHref = "https://www.instagram.com/",
  facebookHref = "https://www.facebook.com/",
  copyright = "© 2026 Apex Detailing. Всі права захищені.",
}: SiteFooterProps) {
  return (
    <footer className="bg-carbon-900 text-clinic-200">
      <div className="container-x py-14">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <a href="#" className="flex items-center gap-3" aria-label={`${brand} — на головну`}>
              {logoSrc ? (
                <img src={logoSrc} alt={`Логотип ${brand}`} className="h-12 w-12 object-contain" />
              ) : (
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-cobalt-500 font-display text-lg font-bold text-white">
                  A
                </span>
              )}
              <span className="font-display text-lg font-semibold text-white">{brand}</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-clinic-200/70">{description}</p>
          </div>

          {/* Navigation */}
          <nav className="flex flex-col gap-3 text-sm">
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-clinic-200/50">
              Навігація
            </p>
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="w-fit text-clinic-200/80 transition hover:text-cobalt-500"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Contacts + socials */}
          <div className="text-sm">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-clinic-200/50">
              Контакти
            </p>
            <a href={phoneHref} className="block text-clinic-200/80 transition hover:text-cobalt-500">
              {phone}
            </a>
            <a
              href={`mailto:${email}`}
              className="mt-1 block text-clinic-200/80 transition hover:text-cobalt-500"
            >
              {email}
            </a>
            <p className="mt-3 text-clinic-200/60">{address}</p>

            <div className="mt-5 flex gap-3">
              <a
                href={instagramHref}
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 transition hover:bg-cobalt-500"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href={facebookHref}
                aria-label="Facebook"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 transition hover:bg-cobalt-500"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-clinic-200/50">
          {copyright}
        </div>
      </div>
    </footer>
  );
}
