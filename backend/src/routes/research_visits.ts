import { Hono } from 'hono';
import type { Env } from '../types.ts';

export const researchVisitRoutes = new Hono<{ Bindings: Env }>();

researchVisitRoutes.get('/', async (c) => {
  const { results } = await c.env.DB.prepare('SELECT * FROM research_visits ORDER BY sort_order').all();
  return c.json(results);
});

researchVisitRoutes.post('/', async (c) => {
  const body = await c.req.json();
  const result = await c.env.DB.prepare(`
    INSERT INTO research_visits (institution, location, period, supervisor, supervisor_url, sort_order)
    VALUES (?, ?, ?, ?, ?, ?)
  `).bind(body.institution, body.location, body.period, body.supervisor, body.supervisor_url, body.sort_order ?? 0).run();
  return c.json({ id: result.meta.last_row_id }, 201);
});

researchVisitRoutes.put('/:id', async (c) => {
  const id = c.req.param('id');
  const body = await c.req.json();
  await c.env.DB.prepare(`
    UPDATE research_visits SET institution = ?, location = ?, period = ?, supervisor = ?, supervisor_url = ?, sort_order = ? WHERE id = ?
  `).bind(body.institution, body.location, body.period, body.supervisor, body.supervisor_url, body.sort_order ?? 0, id).run();
  return c.json({ success: true });
});

researchVisitRoutes.delete('/:id', async (c) => {
  await c.env.DB.prepare('DELETE FROM research_visits WHERE id = ?').bind(c.req.param('id')).run();
  return c.json({ success: true });
});
