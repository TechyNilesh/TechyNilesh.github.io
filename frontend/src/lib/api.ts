const API_BASE = import.meta.env.VITE_API_URL ?? 'https://api.nileshverma.com';

export const API = {
  baseUrl: API_BASE,

  assetUrl(r2Key: string): string {
    return `${API_BASE}/api/assets/${r2Key}`;
  },

  async get<T>(path: string): Promise<T> {
    const res = await fetch(`${API_BASE}${path}`);
    if (!res.ok) throw new Error(`API ${path}: ${res.status}`);
    return res.json();
  },
};
