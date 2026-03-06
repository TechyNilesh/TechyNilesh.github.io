import { Hono } from 'hono';
import type { Env } from '../types.ts';

export const uploadRoutes = new Hono<{ Bindings: Env }>();

// Upload a file to R2
uploadRoutes.post('/', async (c) => {
  const formData = await c.req.formData();
  const file = formData.get('file') as File | null;
  const key = formData.get('key') as string | null;

  if (!file || !key) {
    return c.json({ error: 'file and key are required' }, 400);
  }

  await c.env.BUCKET.put(key, file.stream(), {
    httpMetadata: { contentType: file.type },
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
