// Self-contained placeholder images (inline SVG data URIs) so component
// previews render even under a strict CSP that blocks external hosts.

function svg(w: number, h: number, from: string, to: string, label: string): string {
  const markup = `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}'>
    <defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
      <stop offset='0' stop-color='${from}'/><stop offset='1' stop-color='${to}'/>
    </linearGradient></defs>
    <rect width='${w}' height='${h}' fill='url(#g)'/>
    <text x='50%' y='50%' fill='rgba(255,255,255,0.85)' font-family='Inter, sans-serif'
      font-size='${Math.round(Math.min(w, h) / 12)}' font-weight='600'
      text-anchor='middle' dominant-baseline='middle'>${label}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(markup)}`;
}

/** Wide hero background. */
export const heroImage = svg(1280, 720, "#0a0e16", "#1d4ed8", "Apex Detailing");

/** Square service photo. */
export const serviceImage = svg(320, 320, "#111827", "#2563eb", "Service");

/** Tall feature-card background. */
export const featureImage = svg(640, 800, "#1e40af", "#0a0e16", "Feature");
