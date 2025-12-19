export function apiBase() {
  const raw = import.meta.env.VITE_API_URL || 'http://localhost:3001';
  const base = String(raw).trim().replace(/\/+$/, '');
  // Remove trailing '/api' from base if present to avoid double prefixes
  return base.replace(/\/api(?:\/)?.*$/i, '');
}

export function apiUrl(path = '') {
  // Normalize leading slashes and strip accidental leading 'api/' in the path
  const p = typeof path === 'string' ? path : '';
  const cleaned = p.trim().replace(/^\/+/, '');
  const withoutLeadingApi = cleaned.replace(/^api\/+/, '');
  return `${apiBase()}/api${withoutLeadingApi ? `/${withoutLeadingApi}` : ''}`;
}