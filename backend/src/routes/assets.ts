import { Hono } from 'hono';
import type { Env } from '../types.ts';

const mimeTypes: Record<string, string> = {
  bib: 'text/plain; charset=utf-8',
  pdf: 'application/pdf',
  ppt: 'application/vnd.ms-powerpoint',
  pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  gif: 'image/gif',
  webp: 'image/webp',
  svg: 'image/svg+xml',
  mp4: 'video/mp4',
  webm: 'video/webm',
};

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

  // Ensure correct Content-Type based on extension
  const ext = key.split('.').pop()?.toLowerCase() || '';
  if (mimeTypes[ext]) {
    headers.set('Content-Type', mimeTypes[ext]);
  }
  // Force inline display instead of download
  headers.set('Content-Disposition', 'inline');

  return new Response(object.body, { headers });
});
