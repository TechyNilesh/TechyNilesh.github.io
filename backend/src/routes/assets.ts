import { Hono } from 'hono';
import type { Env } from '../types.ts';

export const assetRoutes = new Hono<{ Bindings: Env }>();

// Serve files from R2 via /api/assets/<r2_key>
assetRoutes.get('/*', async (c) => {
  const url = new URL(c.req.url);
  const key = url.pathname.replace('/api/assets/', '');
  if (!key) return c.json({ error: 'key required' }, 400);

  const object = await c.env.BUCKET.get(key);
  if (!object) return c.json({ error: 'not found' }, 404);

  const headers = new Headers();
  object.writeHttpMetadata(headers);
  headers.set('Cache-Control', 'public, max-age=31536000, immutable');

  return new Response(object.body, { headers });
});
