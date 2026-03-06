import { Hono } from 'hono';
import type { Env } from '../types.ts';

export const educationRoutes = new Hono<{ Bindings: Env }>();

educationRoutes.get('/', async (c) => {
  const { results } = await c.env.DB.prepare('SELECT * FROM education ORDER BY sort_order').all();
  return c.json(results);
});

educationRoutes.post('/', async (c) => {
  const body = await c.req.json();
  const result = await c.env.DB.prepare(`
    INSERT INTO education (degree, institution, period, detail, sort_order)
    VALUES (?, ?, ?, ?, ?)
  `).bind(body.degree, body.institution, body.period, body.detail, body.sort_order ?? 0).run();
  return c.json({ id: result.meta.last_row_id }, 201);
});

educationRoutes.put('/:id', async (c) => {
  const id = c.req.param('id');
  const body = await c.req.json();
  await c.env.DB.prepare(`
    UPDATE education SET degree = ?, institution = ?, period = ?, detail = ?, sort_order = ? WHERE id = ?
  `).bind(body.degree, body.institution, body.period, body.detail, body.sort_order ?? 0, id).run();
  return c.json({ success: true });
});

educationRoutes.delete('/:id', async (c) => {
  await c.env.DB.prepare('DELETE FROM education WHERE id = ?').bind(c.req.param('id')).run();
  return c.json({ success: true });
});
