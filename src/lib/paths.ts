/** Prefix a public file path with the site's base path (GitHub Pages sub-folder). */
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}

/** URL of the page for a language: German at the root, English under /en/. */
export function pageUrl(lang: 'de' | 'en'): string {
  return asset(lang === 'de' ? '' : 'en/');
}
