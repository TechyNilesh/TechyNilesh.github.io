import { Hono } from 'hono';
import type { Env } from '../types.ts';

export const projectRoutes = new Hono<{ Bindings: Env }>();

projectRoutes.get('/', async (c) => {
  const { results } = await c.env.DB.prepare('SELECT * FROM projects ORDER BY sort_order').all();

  const projectsWithImages = await Promise.all(results.map(async (proj) => {
    const { results: imgs } = await c.env.DB.prepare(
      'SELECT id, entity_type, entity_slug, r2_key, alt_text AS alt, sort_order, uploaded_at FROM images WHERE entity_type = ? AND entity_slug = ? ORDER BY sort_order'
    ).bind('project', proj.slug).all();

    return {
      ...proj,
      tags: JSON.parse(proj.tags as string),
      images: imgs,
    };
  }));

  return c.json(projectsWithImages);
});

projectRoutes.post('/', async (c) => {
  const body = await c.req.json();
  const slug = body.slug || `project-${Date.now()}`;
  const type = body.type || 'opensource';
  const result = await c.env.DB.prepare(`
    INSERT INTO projects (title, type, subtitle, description, tags, link, github_url, slug, sort_order)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).bind(body.title || 'Untitled', type, body.subtitle || '', body.description || '',
    JSON.stringify(body.tags || []), body.link || '', body.github_url || '', slug, body.sort_order ?? 0).run();
  return c.json({ id: result.meta.last_row_id }, 201);
});

projectRoutes.put('/:id', async (c) => {
  const id = c.req.param('id');
  const body = await c.req.json();
  const existing = await c.env.DB.prepare('SELECT slug FROM projects WHERE id = ?').bind(id).first<{ slug: string }>();
  if (!existing) return c.json({ error: 'Not found' }, 404);

  await c.env.DB.prepare(`
    UPDATE projects SET title = ?, type = ?, subtitle = ?, description = ?,
    tags = ?, link = ?, github_url = ?, slug = ?, sort_order = ? WHERE id = ?
  `).bind(body.title, body.type, body.subtitle, body.description,
    JSON.stringify(body.tags), body.link, body.github_url, body.slug, body.sort_order ?? 0, id).run();

  if (existing.slug !== body.slug) {
    await c.env.DB.prepare(`
      UPDATE images SET entity_slug = ? WHERE entity_type = ? AND entity_slug = ?
    `).bind(body.slug, 'project', existing.slug).run();
  }

  return c.json({ success: true });
});

projectRoutes.delete('/:id', async (c) => {
  await c.env.DB.prepare('DELETE FROM projects WHERE id = ?').bind(c.req.param('id')).run();
  return c.json({ success: true });
});
