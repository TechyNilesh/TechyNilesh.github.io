import { Hono } from 'hono';
import type { Env } from '../types.ts';

export const achievementRoutes = new Hono<{ Bindings: Env }>();

achievementRoutes.get('/', async (c) => {
  const { results } = await c.env.DB.prepare('SELECT * FROM achievements ORDER BY sort_order').all();
  return c.json(results);
});

achievementRoutes.post('/', async (c) => {
  const body = await c.req.json();
  const result = await c.env.DB.prepare(`
    INSERT INTO achievements (title, category, sort_order) VALUES (?, ?, ?)
  `).bind(body.title, body.category, body.sort_order ?? 0).run();
  return c.json({ id: result.meta.last_row_id }, 201);
});

achievementRoutes.put('/:id', async (c) => {
  const id = c.req.param('id');
  const body = await c.req.json();
  await c.env.DB.prepare(`
    UPDATE achievements SET title = ?, category = ?, sort_order = ? WHERE id = ?
  `).bind(body.title, body.category, body.sort_order ?? 0, id).run();
  return c.json({ success: true });
});

achievementRoutes.delete('/:id', async (c) => {
  await c.env.DB.prepare('DELETE FROM achievements WHERE id = ?').bind(c.req.param('id')).run();
  return c.json({ success: true });
});
