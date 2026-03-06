import { Hono } from 'hono';
import type { Env } from '../types.ts';

export const skillsRoutes = new Hono<{ Bindings: Env }>();

skillsRoutes.get('/', async (c) => {
  const { results } = await c.env.DB.prepare('SELECT * FROM skills ORDER BY sort_order').all();
  return c.json(results.map((r) => ({
    ...r,
    items: JSON.parse(r.items as string),
  })));
});

skillsRoutes.post('/', async (c) => {
  const body = await c.req.json();
  const result = await c.env.DB.prepare(`
    INSERT INTO skills (category, items, sort_order) VALUES (?, ?, ?)
  `).bind(body.category, JSON.stringify(body.items), body.sort_order ?? 0).run();
  return c.json({ id: result.meta.last_row_id }, 201);
});

skillsRoutes.put('/:id', async (c) => {
  const id = c.req.param('id');
  const body = await c.req.json();
  await c.env.DB.prepare(`
    UPDATE skills SET category = ?, items = ?, sort_order = ? WHERE id = ?
  `).bind(body.category, JSON.stringify(body.items), body.sort_order ?? 0, id).run();
  return c.json({ success: true });
});

skillsRoutes.delete('/:id', async (c) => {
  await c.env.DB.prepare('DELETE FROM skills WHERE id = ?').bind(c.req.param('id')).run();
  return c.json({ success: true });
});
