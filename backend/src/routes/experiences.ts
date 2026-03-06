import { Hono } from 'hono';
import type { Env } from '../types.ts';

export const experienceRoutes = new Hono<{ Bindings: Env }>();

experienceRoutes.get('/', async (c) => {
  const { results } = await c.env.DB.prepare('SELECT * FROM experiences ORDER BY sort_order').all();
  return c.json(results);
});

experienceRoutes.post('/', async (c) => {
  const body = await c.req.json();
  const result = await c.env.DB.prepare(`
    INSERT INTO experiences (role, company, period, location, description, sort_order)
    VALUES (?, ?, ?, ?, ?, ?)
  `).bind(body.role, body.company, body.period, body.location, body.description, body.sort_order ?? 0).run();
  return c.json({ id: result.meta.last_row_id }, 201);
});

experienceRoutes.put('/:id', async (c) => {
  const id = c.req.param('id');
  const body = await c.req.json();
  await c.env.DB.prepare(`
    UPDATE experiences SET role = ?, company = ?, period = ?, location = ?, description = ?, sort_order = ?
    WHERE id = ?
  `).bind(body.role, body.company, body.period, body.location, body.description, body.sort_order ?? 0, id).run();
  return c.json({ success: true });
});

experienceRoutes.delete('/:id', async (c) => {
  await c.env.DB.prepare('DELETE FROM experiences WHERE id = ?').bind(c.req.param('id')).run();
  return c.json({ success: true });
});
