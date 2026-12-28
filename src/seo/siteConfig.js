export const PRODUCTION_ORIGIN = 'https://nisdon.com';

export function normalizePublicPath(path = '/') {
  const clean = path.split(/[?#]/, 1)[0] || '/';
  return clean === '/' ? '/' : clean.replace(/\/+$/, '') || '/';
}
