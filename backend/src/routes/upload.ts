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

export const uploadRoutes = new Hono<{ Bindings: Env }>();

// Upload a file to R2
uploadRoutes.post('/', async (c) => {
  const formData = await c.req.formData();
  const file = formData.get('file') as File | null;
  const key = formData.get('key') as string | null;

  if (!file || !key) {
    return c.json({ error: 'file and key are required' }, 400);
  }

  const ext = (key.split('.').pop() || '').toLowerCase();
  const contentType = mimeTypes[ext] || file.type || 'application/octet-stream';

  await c.env.BUCKET.put(key, file.stream(), {
    httpMetadata: { contentType },
  });

  return c.json({
    key,
    url: `/api/assets/${key}`,
  }, 201);
});

// Delete a file from R2
uploadRoutes.delete('/', async (c) => {
  const { key } = await c.req.json();
  if (!key) return c.json({ error: 'key is required' }, 400);

  await c.env.BUCKET.delete(key);
  return c.json({ success: true });
});

// List files in R2 by prefix
uploadRoutes.get('/list', async (c) => {
  const prefix = c.req.query('prefix') ?? '';
  const listed = await c.env.BUCKET.list({ prefix });
  return c.json(listed.objects.map((obj) => ({
    key: obj.key,
    size: obj.size,
    uploaded: obj.uploaded,
  })));
});
