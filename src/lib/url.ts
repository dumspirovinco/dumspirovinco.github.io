/** Prefix an internal path with the configured base (needed for GitHub Pages project sites). */
export const url = (path = '/') => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
};

/** Render **bold** markers in data strings as <strong>. Input is trusted, author-written text. */
export const md = (s: string) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-fg">$1</strong>');

export const fmtDate = (d: Date, opts: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short', day: 'numeric' }) =>
  d.toLocaleDateString('en-IN', opts);

export const readingTime = (body = '') => Math.max(1, Math.round(body.split(/\s+/).length / 220));
