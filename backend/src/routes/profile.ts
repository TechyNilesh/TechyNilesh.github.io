import { Hono } from 'hono';
import type { Env } from '../types.ts';

export const profileRoutes = new Hono<{ Bindings: Env }>();

profileRoutes.get('/', async (c) => {
  const result = await c.env.DB.prepare('SELECT * FROM profile WHERE id = 1').first();
  if (!result) return c.json({ error: 'Profile not found' }, 404);

  // Find latest CV from R2 by listing documents folder
  const listed = await c.env.BUCKET.list({ prefix: 'portfolio/documents/Nilesh-Verma-CV-' });
  if (listed.objects.length > 0) {
    const sorted = listed.objects.sort((a, b) => b.uploaded.getTime() - a.uploaded.getTime());
    result.resume_url = sorted[0].key;
  }

  return c.json(result);
});

profileRoutes.put('/', async (c) => {
  const body = await c.req.json();
  await c.env.DB.prepare(`
    UPDATE profile SET name = ?, title = ?, bio = ?, location = ?, email = ?,
    profile_image_url = ?, resume_url = ?, updated_at = CURRENT_TIMESTAMP
    WHERE id = 1
  `).bind(body.name, body.title, body.bio, body.location, body.email,
    body.profile_image_url, body.resume_url).run();
  return c.json({ success: true });
});
