/**
 * Resolve local public asset paths consistently across:
 * - GitHub Pages / Vite web build (base '/Nova/') -> '/Nova/images/...'
 * - Standalone offline file:// build (base './') -> './images/...'
 */
const IS_OFFLINE = import.meta.env.VITE_OFFLINE_BUILD === 'true';
const BASE_URL = import.meta.env.BASE_URL || '/';

export function assetUrl(path) {
  const clean = String(path || '').replace(/^\/+/, '');
  if (IS_OFFLINE) return `./${clean}`;
  const normalizedBase = BASE_URL.endsWith('/') ? BASE_URL : `${BASE_URL}/`;
  return `${normalizedBase}${clean}`;
}
