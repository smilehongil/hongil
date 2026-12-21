const b = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Prefix a site path with the base path, e.g. u('/about') -> /hongil/about */
export const u = (p: string) => (p.startsWith('http') ? p : b + p);
/** Dark or light text for a coloured tile */
export const inkFor = (hex: string) => {
  const h = hex.replace('#', '');
  const [r, g, bl] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  return lum > 0.45 ? '#111111' : '#ffffff';
};
export const fmt = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
