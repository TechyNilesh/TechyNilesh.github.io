import { Hono } from 'hono';
import type { Env } from '../types.ts';

export const imageRoutes = new Hono<{ Bindings: Env }>();

imageRoutes.get('/', async (c) => {
  const entityType = c.req.query('entity_type');
  const entitySlug = c.req.query('entity_slug');
  let query = 'SELECT id, entity_type, entity_slug, r2_key, alt_text AS alt, sort_order, uploaded_at FROM images';
  const binds: string[] = [];
  if (entityType && entitySlug) {
    query += ' WHERE entity_type = ? AND entity_slug = ?';
    binds.push(entityType, entitySlug);
  }
  query += ' ORDER BY sort_order';
  const { results } = await c.env.DB.prepare(query).bind(...binds).all();
  return c.json(results);
});

imageRoutes.post('/', async (c) => {
  const body = await c.req.json();
  const result = await c.env.DB.prepare(`
    INSERT INTO images (entity_type, entity_slug, r2_key, alt_text, sort_order)
    VALUES (?, ?, ?, ?, ?)
  `).bind(body.entity_type, body.entity_slug, body.r2_key, body.alt ?? '', body.sort_order ?? 0).run();
  return c.json({ id: result.meta.last_row_id }, 201);
});

imageRoutes.delete('/:id', async (c) => {
  await c.env.DB.prepare('DELETE FROM images WHERE id = ?').bind(c.req.param('id')).run();
  return c.json({ success: true });
});
