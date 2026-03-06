import { Hono } from 'hono';
import type { Env } from '../types.ts';

export const mediaRoutes = new Hono<{ Bindings: Env }>();

mediaRoutes.get('/', async (c) => {
  const { results } = await c.env.DB.prepare('SELECT * FROM media ORDER BY sort_order').all();

  const mediaWithImages = await Promise.all(results.map(async (item) => {
    const { results: imgs } = await c.env.DB.prepare(
      'SELECT id, entity_type, entity_slug, r2_key, alt_text AS alt, sort_order, uploaded_at FROM images WHERE entity_type = ? AND entity_slug = ? ORDER BY sort_order'
    ).bind('media', item.slug).all();

    return {
      ...item,
      tags: item.tags ? JSON.parse(item.tags as string) : [],
      links: item.links ? JSON.parse(item.links as string) : [],
      images: imgs,
    };
  }));

  return c.json(mediaWithImages);
});

mediaRoutes.post('/', async (c) => {
  const body = await c.req.json();
  const slug = body.slug || `media-${Date.now()}`;
  const type = body.type || 'presentation';
  const result = await c.env.DB.prepare(`
    INSERT INTO media (title, type, date, description, source, tags, links, slug, sort_order)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).bind(body.title || 'Untitled', type, body.date || '', body.description || '', body.source || '',
    JSON.stringify(body.tags || []), JSON.stringify(body.links || []), slug, body.sort_order ?? 0).run();
  return c.json({ id: result.meta.last_row_id }, 201);
});

mediaRoutes.put('/:id', async (c) => {
  const id = c.req.param('id');
  const body = await c.req.json();
  const existing = await c.env.DB.prepare('SELECT slug FROM media WHERE id = ?').bind(id).first<{ slug: string }>();
  if (!existing) return c.json({ error: 'Not found' }, 404);

  await c.env.DB.prepare(`
    UPDATE media SET title = ?, type = ?, date = ?, description = ?, source = ?,
    tags = ?, links = ?, slug = ?, sort_order = ? WHERE id = ?
  `).bind(body.title, body.type, body.date, body.description, body.source,
    JSON.stringify(body.tags), JSON.stringify(body.links), body.slug, body.sort_order ?? 0, id).run();

  if (existing.slug !== body.slug) {
    await c.env.DB.prepare(`
      UPDATE images SET entity_slug = ? WHERE entity_type = ? AND entity_slug = ?
    `).bind(body.slug, 'media', existing.slug).run();
  }

  return c.json({ success: true });
});

mediaRoutes.delete('/:id', async (c) => {
  await c.env.DB.prepare('DELETE FROM media WHERE id = ?').bind(c.req.param('id')).run();
  return c.json({ success: true });
});
