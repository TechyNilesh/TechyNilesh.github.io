const API_BASE = import.meta.env.VITE_API_URL ?? 'https://api.nileshverma.com';

function authHeaders(extra?: Record<string, string>): Record<string, string> {
  const headers: Record<string, string> = { ...extra };
  const token = localStorage.getItem('admin_token');
  if (token) headers['Authorization'] = `Bearer ${token}`;
  return headers;
}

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

  async post<T>(path: string, body: unknown): Promise<T> {
    const res = await fetch(`${API_BASE}${path}`, {
      method: 'POST',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error(`API POST ${path}: ${res.status}`);
    return res.json();
  },

  async put<T>(path: string, body: unknown): Promise<T> {
    const res = await fetch(`${API_BASE}${path}`, {
      method: 'PUT',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error(`API PUT ${path}: ${res.status}`);
    return res.json();
  },

  async del<T>(path: string): Promise<T> {
    const res = await fetch(`${API_BASE}${path}`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    if (!res.ok) throw new Error(`API DELETE ${path}: ${res.status}`);
    return res.json();
  },

  async upload(file: File, key: string): Promise<{ key: string; url: string }> {
    const form = new FormData();
    form.append('file', file);
    form.append('key', key);
    const res = await fetch(`${API_BASE}/api/upload`, {
      method: 'POST',
      headers: authHeaders(),
      body: form,
    });
    if (!res.ok) throw new Error(`Upload failed: ${res.status}`);
    return res.json();
  },

  async deleteFile(key: string): Promise<void> {
    await fetch(`${API_BASE}/api/upload`, {
      method: 'DELETE',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ key }),
    });
  },

  async login(username: string, password: string): Promise<boolean> {
    const res = await fetch(`${API_BASE}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    if (!res.ok) return false;
    const { token } = await res.json();
    localStorage.setItem('admin_token', token);
    return true;
  },

  async verifyAuth(): Promise<boolean> {
    const token = localStorage.getItem('admin_token');
    if (!token) return false;
    try {
      const res = await fetch(`${API_BASE}/api/auth/verify`, {
        headers: { 'Authorization': `Bearer ${token}` },
      });
      const { valid } = await res.json();
      if (!valid) localStorage.removeItem('admin_token');
      return valid;
    } catch {
      return false;
    }
  },

  logout() {
    localStorage.removeItem('admin_token');
  },
};
