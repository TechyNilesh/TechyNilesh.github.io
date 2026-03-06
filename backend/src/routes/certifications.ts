import { Hono } from 'hono';
import type { Env } from '../types.ts';

export const certificationRoutes = new Hono<{ Bindings: Env }>();

certificationRoutes.get('/', async (c) => {
  const { results } = await c.env.DB.prepare('SELECT * FROM certifications ORDER BY sort_order').all();
  return c.json(results);
});

certificationRoutes.post('/', async (c) => {
  const body = await c.req.json();
  const result = await c.env.DB.prepare(`
    INSERT INTO certifications (name, provider, year, link, sort_order) VALUES (?, ?, ?, ?, ?)
  `).bind(body.name, body.provider, body.year, body.link, body.sort_order ?? 0).run();
  return c.json({ id: result.meta.last_row_id }, 201);
});

certificationRoutes.put('/:id', async (c) => {
  const id = c.req.param('id');
  const body = await c.req.json();
  await c.env.DB.prepare(`
    UPDATE certifications SET name = ?, provider = ?, year = ?, link = ?, sort_order = ? WHERE id = ?
  `).bind(body.name, body.provider, body.year, body.link, body.sort_order ?? 0, id).run();
  return c.json({ success: true });
});

certificationRoutes.delete('/:id', async (c) => {
  await c.env.DB.prepare('DELETE FROM certifications WHERE id = ?').bind(c.req.param('id')).run();
  return c.json({ success: true });
});
