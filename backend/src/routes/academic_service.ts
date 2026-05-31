import { Hono } from 'hono';
import type { Env } from '../types.ts';

export const academicServiceRoutes = new Hono<{ Bindings: Env }>();

academicServiceRoutes.get('/', async (c) => {
  const { results } = await c.env.DB.prepare('SELECT * FROM academic_service ORDER BY sort_order').all();
  return c.json(results);
});

academicServiceRoutes.post('/', async (c) => {
  const body = await c.req.json();
  const result = await c.env.DB.prepare(`
    INSERT INTO academic_service (name, category, years, sort_order) VALUES (?, ?, ?, ?)
  `).bind(body.name, body.category, body.years, body.sort_order ?? 0).run();
  return c.json({ id: result.meta.last_row_id }, 201);
});

academicServiceRoutes.put('/:id', async (c) => {
  const id = c.req.param('id');
  const body = await c.req.json();
  await c.env.DB.prepare(`
    UPDATE academic_service SET name = ?, category = ?, years = ?, sort_order = ? WHERE id = ?
  `).bind(body.name, body.category, body.years, body.sort_order ?? 0, id).run();
  return c.json({ success: true });
});

academicServiceRoutes.delete('/:id', async (c) => {
  await c.env.DB.prepare('DELETE FROM academic_service WHERE id = ?').bind(c.req.param('id')).run();
  return c.json({ success: true });
});
