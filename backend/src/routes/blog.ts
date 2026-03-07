import { Hono } from 'hono';
import type { Env } from '../types.ts';

export const blogRoutes = new Hono<{ Bindings: Env }>();

function parseCDATA(text: string): string {
  return text.replace(/^<!\[CDATA\[/, '').replace(/\]\]>$/, '').trim();
}

function extractBetween(xml: string, tag: string): string {
  const re = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`);
  const match = xml.match(re);
  return match ? parseCDATA(match[1].trim()) : '';
}

function extractAllItems(xml: string): string[] {
  const items: string[] = [];
  let rest = xml;
  while (true) {
    const start = rest.indexOf('<item>');
    const end = rest.indexOf('</item>');
    if (start === -1 || end === -1) break;
    items.push(rest.slice(start + 6, end));
    rest = rest.slice(end + 7);
  }
  return items;
}

function extractCategories(itemXml: string): string[] {
  const cats: string[] = [];
  const re = /<category><!\[CDATA\[([^\]]*)\]\]><\/category>/g;
  let m;
  while ((m = re.exec(itemXml)) !== null) {
    cats.push(m[1]);
  }
  return cats;
}

function extractFirstImage(html: string): string {
  const match = html.match(/<img[^>]+src="([^"]+)"/);
  return match ? match[1] : '';
}

blogRoutes.get('/medium-feed', async (c) => {
  const res = await fetch('https://medium.com/feed/@techynilesh', {
    headers: { 'User-Agent': 'Mozilla/5.0' },
  });
  if (!res.ok) {
    return c.json({ error: 'Failed to fetch Medium feed' }, 502);
  }
  const xml = await res.text();
  const itemsXml = extractAllItems(xml);

  const items = itemsXml.map((item) => {
    const description = extractBetween(item, 'description');
    return {
      title: extractBetween(item, 'title'),
      pubDate: extractBetween(item, 'pubDate'),
      link: extractBetween(item, 'link'),
      description,
      categories: extractCategories(item),
      thumbnail: extractFirstImage(description),
    };
  });

  return c.json({ status: 'ok', items });
});
