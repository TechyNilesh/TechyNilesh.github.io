import { Hono } from 'hono';
import type { Env } from '../types.ts';

export const publicationRoutes = new Hono<{ Bindings: Env }>();

publicationRoutes.get('/', async (c) => {
  const { results } = await c.env.DB.prepare('SELECT * FROM publications ORDER BY year DESC, id DESC').all();

  const pubsWithImages = await Promise.all(results.map(async (pub) => {
    const { results: imgs } = await c.env.DB.prepare(
      'SELECT * FROM images WHERE entity_type = ? AND entity_slug = ? ORDER BY sort_order'
    ).bind('publication', pub.slug).all();

    return {
      ...pub,
      authors: JSON.parse(pub.authors as string),
      keywords: pub.keywords ? JSON.parse(pub.keywords as string) : [],
      images: imgs,
    };
  }));

  return c.json(pubsWithImages);
});

publicationRoutes.get('/:slug', async (c) => {
  const pub = await c.env.DB.prepare('SELECT * FROM publications WHERE slug = ?').bind(c.req.param('slug')).first();
  if (!pub) return c.json({ error: 'Not found' }, 404);

  const { results: imgs } = await c.env.DB.prepare(
    'SELECT * FROM images WHERE entity_type = ? AND entity_slug = ? ORDER BY sort_order'
  ).bind('publication', pub.slug).all();

  return c.json({
    ...pub,
    authors: JSON.parse(pub.authors as string),
    keywords: pub.keywords ? JSON.parse(pub.keywords as string) : [],
    images: imgs,
  });
});

publicationRoutes.post('/', async (c) => {
  const body = await c.req.json();
  const slug = body.slug || `pub-${Date.now()}`;
  const type = body.type || 'conference';
  const result = await c.env.DB.prepare(`
    INSERT INTO publications (title, authors, venue, year, date, abstract, keywords, doi, paper_link, type, slug)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).bind(body.title || 'Untitled', JSON.stringify(body.authors || []), body.venue || '', body.year || new Date().getFullYear(), body.date || '',
    body.abstract || '', JSON.stringify(body.keywords || []), body.doi || '', body.paper_link || '', type, slug).run();
  return c.json({ id: result.meta.last_row_id }, 201);
});

publicationRoutes.put('/:id', async (c) => {
  const id = c.req.param('id');
  const body = await c.req.json();
  await c.env.DB.prepare(`
    UPDATE publications SET title = ?, authors = ?, venue = ?, year = ?, date = ?,
    abstract = ?, keywords = ?, doi = ?, paper_link = ?, type = ?, slug = ? WHERE id = ?
  `).bind(body.title, JSON.stringify(body.authors), body.venue, body.year, body.date,
    body.abstract, JSON.stringify(body.keywords), body.doi, body.paper_link, body.type, body.slug, id).run();
  return c.json({ success: true });
});

publicationRoutes.delete('/:id', async (c) => {
  await c.env.DB.prepare('DELETE FROM publications WHERE id = ?').bind(c.req.param('id')).run();
  return c.json({ success: true });
});
