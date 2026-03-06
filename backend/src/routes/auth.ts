import { Hono } from 'hono';
import type { Env } from '../types.ts';

export const authRoutes = new Hono<{ Bindings: Env }>();

async function createToken(secret: string, payload: string): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']
  );
  const exp = Date.now() + 24 * 60 * 60 * 1000; // 24h
  const data = `${payload}:${exp}`;
  const sig = await crypto.subtle.sign('HMAC', key, encoder.encode(data));
  const sigHex = [...new Uint8Array(sig)].map(b => b.toString(16).padStart(2, '0')).join('');
  return btoa(`${data}:${sigHex}`);
}

export async function verifyToken(secret: string, token: string): Promise<boolean> {
  try {
    const decoded = atob(token);
    const parts = decoded.split(':');
    const sigHex = parts.pop()!;
    const exp = parseInt(parts.pop()!);
    const payload = parts.join(':');

    if (Date.now() > exp) return false;

    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey(
      'raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']
    );
    const sigBytes = new Uint8Array(sigHex.match(/.{2}/g)!.map(b => parseInt(b, 16)));
    return await crypto.subtle.verify('HMAC', key, sigBytes, encoder.encode(`${payload}:${exp}`));
  } catch {
    return false;
  }
}

authRoutes.post('/login', async (c) => {
  const { username, password } = await c.req.json();

  if (username === c.env.ADMIN_USER && password === c.env.ADMIN_PASS) {
    const token = await createToken(c.env.ADMIN_SECRET, username);
    return c.json({ token });
  }

  return c.json({ error: 'Invalid credentials' }, 401);
});

authRoutes.get('/verify', async (c) => {
  const auth = c.req.header('Authorization');
  if (!auth?.startsWith('Bearer ')) return c.json({ valid: false }, 401);

  const valid = await verifyToken(c.env.ADMIN_SECRET, auth.slice(7));
  return c.json({ valid });
});
