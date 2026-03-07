import { Hono } from 'hono';
import type { Env } from '../types.ts';

export const blogRoutes = new Hono<{ Bindings: Env }>();

blogRoutes.get('/medium-feed', async (c) => {
  const res = await fetch(
    'https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@techynilesh'
  );
  if (!res.ok) {
    return c.json({ error: 'Failed to fetch Medium feed' }, 502);
  }
  const data = await res.json();
  return c.json(data);
});
