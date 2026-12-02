// Server-side content for crawlers and AI tools that do not run JavaScript.
//
// The React app builds every page in the browser from api.nileshverma.com, so a plain
// fetch of the site used to return an empty shell. The Pages Functions in ../functions
// call into this file to (1) put the same content into the HTML as real text and
// (2) serve it as Markdown at /llms.txt and /llms-full.txt.
//
// The text sits inside #root, so React replaces it as soon as the app mounts. It is
// visually hidden for JavaScript users (no flash of unstyled text) and shown when
// JavaScript is off.

/* eslint-disable @typescript-eslint/no-explicit-any */

const SITE = 'https://nileshverma.com';
const API = 'https://api.nileshverma.com';
const DATA_TTL_SECONDS = 300;

export type Route = 'home' | 'publications' | 'projects' | 'media' | 'blog';

interface SiteData {
  profile: any;
  experiences: any[];
  education: any[];
  skills: any[];
  publications: any[];
  projects: any[];
  media: any[];
  achievements: any[];
  visits: any[];
  service: any[];
  blog: any[];
}

// ---------- data ----------

async function getJson(path: string, fallback: any): Promise<any> {
  try {
    const res = await fetch(`${API}${path}`, { headers: { accept: 'application/json' } });
    if (!res.ok) return fallback;
    return await res.json();
  } catch {
    return fallback;
  }
}

export async function loadData(waitUntil?: (p: Promise<unknown>) => void): Promise<SiteData> {
  const cache = (globalThis as any).caches?.default;
  const cacheKey = new Request(`${SITE}/__prerender-data-v1`);
  if (cache) {
    const hit = await cache.match(cacheKey);
    if (hit) return (await hit.json()) as SiteData;
  }

  const [profile, experiences, education, skills, publications, projects, media, achievements, visits, service, blog] =
    await Promise.all([
      getJson('/api/profile', {}),
      getJson('/api/experiences', []),
      getJson('/api/education', []),
      getJson('/api/skills', []),
      getJson('/api/publications', []),
      getJson('/api/projects', []),
      getJson('/api/media', []),
      getJson('/api/achievements', []),
      getJson('/api/research-visits', []),
      getJson('/api/academic-service', []),
      getJson('/api/blog/medium-feed', { items: [] }),
    ]);

  const data: SiteData = {
    profile, experiences, education, skills, publications, projects, media,
    achievements, visits, service, blog: blog?.items ?? [],
  };

  // Only cache a complete answer, so one failed API call is not kept for five minutes.
  if (cache && profile?.name && publications.length > 0) {
    const put = cache.put(
      cacheKey,
      new Response(JSON.stringify(data), {
        headers: { 'content-type': 'application/json', 'cache-control': `public, max-age=${DATA_TTL_SECONDS}` },
      }),
    );
    if (waitUntil) waitUntil(put); else await put;
  }
  return data;
}

// ---------- text helpers ----------

function esc(s: unknown): string {
  return String(s ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function safeUrl(u: string): string {
  return /^(https?:|mailto:)/i.test(u) ? u : '#';
}

// The site's light markdown: **bold**, ==[highlight]== and [text](url).
function inlineHtml(s: unknown): string {
  return esc(s)
    .replace(/==\[?([^=\]]+)\]?==/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, text, url) => `<a href="${safeUrl(url)}">${text}</a>`);
}

function inlineMd(s: unknown): string {
  return String(s ?? '').replace(/==\[?([^=\]]+)\]?==/g, '$1');
}

function stripTags(html: unknown): string {
  return String(html ?? '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
}

function list(v: unknown): string[] {
  return Array.isArray(v) ? v.map(String) : [];
}

function pubLinks(p: any): { label: string; url: string }[] {
  const out: { label: string; url: string }[] = [];
  if (p.doi) out.push({ label: 'DOI', url: /^https?:/.test(p.doi) ? p.doi : `https://doi.org/${p.doi}` });
  if (p.paper_link) out.push({ label: 'Paper', url: p.paper_link });
  return out;
}

const TYPE_LABEL: Record<string, string> = {
  conference: 'Conference paper', journal: 'Journal article', preprint: 'Preprint', workshop: 'Workshop paper',
  book: 'Book', 'book-chapter': 'Book chapter', patent: 'Patent', thesis: 'Thesis',
};

const SERVICE_GROUPS: { key: string; label: string }[] = [
  { key: 'other', label: 'Organising' },
  { key: 'conference', label: 'Reviewer' },
  { key: 'journal', label: 'Journals' },
];

function socialLinks(profile: any): { platform: string; url: string }[] {
  return Array.isArray(profile?.social_links) ? profile.social_links : [];
}

// ---------- HTML ----------

function navHtml(): string {
  return `<nav><a href="/">Home</a> · <a href="/publications">Publications</a> · <a href="/projects">Projects</a> · <a href="/media">Media &amp; Talks</a> · <a href="/blog">Blog</a></nav>`;
}

function pubHtml(p: any, withAbstract: boolean): string {
  const links = pubLinks(p).map((l) => `<a href="${esc(safeUrl(l.url))}">${esc(l.label)}</a>`).join(' · ');
  return `<article>
<h3>${esc(p.title)}</h3>
<p>${esc(list(p.authors).join(', '))}</p>
<p><em>${esc(p.venue)}</em>${p.year ? `, ${esc(p.year)}` : ''}${p.type ? ` (${esc(TYPE_LABEL[p.type] ?? p.type)})` : ''}</p>
${withAbstract && p.abstract ? `<p>${esc(p.abstract)}</p>` : ''}
${list(p.keywords).length ? `<p>Keywords: ${esc(list(p.keywords).join(', '))}</p>` : ''}
${links ? `<p>${links}</p>` : ''}
</article>`;
}

function projectHtml(p: any): string {
  const links = [
    p.link ? `<a href="${esc(safeUrl(p.link))}">Website</a>` : '',
    p.github_url ? `<a href="${esc(safeUrl(p.github_url))}">GitHub</a>` : '',
  ].filter(Boolean).join(' · ');
  return `<article>
<h3>${esc(p.title)}${p.subtitle ? ` — ${esc(p.subtitle)}` : ''}</h3>
<p>${inlineHtml(p.description)}</p>
${list(p.tags).length ? `<p>Tags: ${esc(list(p.tags).join(', '))}</p>` : ''}
${links ? `<p>${links}</p>` : ''}
</article>`;
}

function mediaHtml(m: any): string {
  const links = (Array.isArray(m.links) ? m.links : [])
    .map((l: any) => `<a href="${esc(safeUrl(l.url))}">${esc(l.label)}</a>`).join(' · ');
  return `<article>
<h3>${esc(m.title)}</h3>
<p>${[m.source, m.date].filter(Boolean).map(esc).join(' · ')}</p>
<p>${inlineHtml(m.description)}</p>
${links ? `<p>${links}</p>` : ''}
</article>`;
}

function homeHtml(d: SiteData): string {
  const p = d.profile ?? {};
  const social = socialLinks(p)
    .map((s) => `<a href="${esc(safeUrl(s.url))}">${esc(s.platform)}</a>`).join(' · ');
  const service = SERVICE_GROUPS
    .map((g) => ({ label: g.label, items: d.service.filter((s) => s.category === g.key) }))
    .filter((g) => g.items.length > 0);

  return `<header>
<h1>${esc(p.name)}</h1>
<p><strong>${esc(p.title)}</strong>${p.organization_name ? `, ${esc(p.organization_name)}` : ''}${p.location ? ` · ${esc(p.location)}` : ''}</p>
<p>${inlineHtml(p.bio)}</p>
${social ? `<p>${social}</p>` : ''}
${navHtml()}
</header>
<section><h2>About</h2>
${list(p.about_paragraphs).map((x) => `<p>${inlineHtml(x)}</p>`).join('\n')}
</section>
<section><h2>Experience</h2>
${d.experiences.map((e) => `<article><h3>${esc(e.role)} — ${esc(e.company)}</h3><p>${[e.period, e.location].filter(Boolean).map(esc).join(' · ')}</p><p>${inlineHtml(e.description)}</p></article>`).join('\n')}
</section>
<section><h2>Education</h2>
${d.education.map((e) => `<article><h3>${esc(e.degree)} — ${esc(e.institution)}</h3><p>${esc(e.period)}</p>${e.detail ? `<p>${inlineHtml(e.detail)}</p>` : ''}</article>`).join('\n')}
</section>
<section><h2>Selected Publications</h2>
${d.publications.slice(0, 8).map((x) => pubHtml(x, false)).join('\n')}
<p><a href="/publications">All ${d.publications.length} publications with abstracts</a></p>
</section>
<section><h2>Research Visits</h2>
${d.visits.map((v) => `<article><h3>${esc(v.institution)}</h3><p>${[v.location, v.period].filter(Boolean).map(esc).join(' · ')}</p>${v.supervisor ? `<p>Visiting researcher under the supervision of ${inlineHtml(v.supervisor)}</p>` : ''}</article>`).join('\n')}
</section>
<section><h2>Committees &amp; Reviewing</h2>
${service.map((g) => `<p><strong>${esc(g.label)}</strong> ${g.items.map((s) => esc(`${s.name} ${s.years ?? ''}`.trim())).join('; ')}</p>`).join('\n')}
</section>
<section><h2>Awards &amp; Achievements</h2>
<ul>${d.achievements.map((a) => `<li>${inlineHtml(a.title)}</li>`).join('')}</ul>
</section>
<section><h2>Expertise</h2>
${d.skills.map((s) => `<p><strong>${esc(s.category)}</strong> ${esc(list(s.items).join(', '))}</p>`).join('\n')}
</section>
<section><h2>Projects &amp; Open Source</h2>
<ul>${d.projects.map((x) => `<li><strong>${esc(x.title)}</strong>${x.subtitle ? ` — ${esc(x.subtitle)}` : ''}</li>`).join('')}</ul>
<p><a href="/projects">Project details</a> · <a href="/media">Talks and media</a></p>
</section>`;
}

function pageHeader(d: SiteData, title: string, intro: string): string {
  return `<header><h1>${esc(title)}</h1><p>${esc(intro)}</p><p>By <a href="/">${esc(d.profile?.name ?? 'Nilesh Verma')}</a>, ${esc(d.profile?.title ?? '')}${d.profile?.organization_name ? `, ${esc(d.profile.organization_name)}` : ''}</p>${navHtml()}</header>`;
}

function bodyHtml(route: Route, d: SiteData): string {
  switch (route) {
    case 'home':
      return homeHtml(d);
    case 'publications':
      return pageHeader(d, 'Publications', `${d.publications.length} peer-reviewed papers, preprints and other research output.`)
        + `<section>${d.publications.map((x) => pubHtml(x, true)).join('\n')}</section>`;
    case 'projects':
      return pageHeader(d, 'Projects', 'Open-source libraries, research software and products.')
        + `<section>${d.projects.map(projectHtml).join('\n')}</section>`;
    case 'media':
      return pageHeader(d, 'Media & Talks', 'Conference talks, poster sessions, seminars and news.')
        + `<section>${d.media.map(mediaHtml).join('\n')}</section>`;
    case 'blog':
      return pageHeader(d, 'Blog', 'Articles on machine learning, AI and research, published on Medium.')
        + `<section>${d.blog.map((b) => `<article><h3><a href="${esc(safeUrl(b.link))}">${esc(b.title)}</a></h3><p>${esc(b.pubDate)}</p><p>${esc(stripTags(b.description).slice(0, 400))}</p></article>`).join('\n')}</section>`;
  }
}

interface Meta { title: string; description: string; path: string }

function metaFor(route: Route, d: SiteData): Meta | null {
  switch (route) {
    case 'home':
      return null; // index.html already carries the home page tags
    case 'publications':
      return { path: '/publications', title: 'Publications | Nilesh Verma', description: `${d.publications.length} publications by Nilesh Verma on AutoML, data stream learning, foundation models and agentic AI, at venues including KDD and ICDM.` };
    case 'projects':
      return { path: '/projects', title: 'Projects | Nilesh Verma', description: 'Open-source libraries and research software by Nilesh Verma, including TuiML, EngramX, LLMPrice and DeepImageSearch.' };
    case 'media':
      return { path: '/media', title: 'Media & Talks | Nilesh Verma', description: 'Conference talks, poster sessions, invited seminars and news featuring Nilesh Verma.' };
    case 'blog':
      return { path: '/blog', title: 'Blog | Nilesh Verma', description: 'Articles by Nilesh Verma on machine learning, AI and research.' };
  }
}

const HIDE_STYLE = `<style>#prerender{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}</style>
<noscript><style>#prerender{position:static;width:auto;height:auto;margin:0 auto;padding:2rem 1rem;overflow:visible;clip:auto;white-space:normal;max-width:48rem;font-family:system-ui,sans-serif;line-height:1.6}#prerender a{color:inherit}</style></noscript>
<link rel="alternate" type="text/markdown" href="/llms.txt" title="Site content as Markdown">`;

// Takes the static SPA shell and returns it with the page content written in.
export async function renderPage(context: any, route: Route): Promise<Response> {
  const shell: Response = await context.next();
  const method = context.request.method;
  if (method !== 'GET' && method !== 'HEAD') return shell;
  if (!(shell.headers.get('content-type') ?? '').includes('text/html')) return shell;

  try {
    const data = await loadData((p) => context.waitUntil(p));
    if (!data.profile?.name) return shell;

    const body = `<div id="prerender">${bodyHtml(route, data)}</div>`;
    const meta = metaFor(route, data);
    const setContent = (value: string) => ({ element(el: any) { el.setAttribute('content', value); } });

    let rewriter = new (globalThis as any).HTMLRewriter()
      .on('head', { element(el: any) { el.append(HIDE_STYLE, { html: true }); } })
      .on('div#root', { element(el: any) { el.setInnerContent(body, { html: true }); } });

    if (meta) {
      const url = `${SITE}${meta.path}`;
      rewriter = rewriter
        .on('title', { element(el: any) { el.setInnerContent(meta.title); } })
        .on('meta[name="description"]', setContent(meta.description))
        .on('meta[property="og:title"]', setContent(meta.title))
        .on('meta[property="og:description"]', setContent(meta.description))
        .on('meta[property="og:url"]', setContent(url))
        .on('meta[name="twitter:title"]', setContent(meta.title))
        .on('meta[name="twitter:description"]', setContent(meta.description))
        .on('link[rel="canonical"]', { element(el: any) { el.setAttribute('href', url); } });
    }

    const headers = new Headers(shell.headers);
    headers.delete('etag');
    headers.delete('content-length');
    headers.set('cache-control', 'public, max-age=0, must-revalidate');
    return rewriter.transform(new Response(shell.body, { status: shell.status, headers }));
  } catch {
    return shell; // never let prerendering break the site
  }
}

// ---------- Markdown (llms.txt) ----------

function pubMd(p: any, withAbstract: boolean): string {
  const links = pubLinks(p).map((l) => `[${l.label}](${l.url})`).join(' · ');
  const head = `- **${p.title}**. ${list(p.authors).join(', ')}. *${p.venue}*${p.year ? `, ${p.year}` : ''}.${links ? ` ${links}` : ''}`;
  if (!withAbstract) return head;
  const extra = [
    p.abstract ? `  Abstract: ${String(p.abstract).replace(/\s+/g, ' ').trim()}` : '',
    list(p.keywords).length ? `  Keywords: ${list(p.keywords).join(', ')}` : '',
  ].filter(Boolean).join('\n');
  return extra ? `${head}\n${extra}` : head;
}

export function llmsText(d: SiteData, full: boolean): string {
  const p = d.profile ?? {};
  const out: string[] = [];
  out.push(`# ${p.name}`);
  out.push('');
  out.push(`> ${p.title}${p.organization_name ? `, ${p.organization_name}` : ''}${p.location ? ` (${p.location})` : ''}. ${inlineMd(p.bio)}`);
  out.push('');
  out.push(`This file is generated from the same database as ${SITE}, so it is always current. ${full
    ? 'It is the full version, with paper abstracts and all descriptions.'
    : `A longer version with paper abstracts is at ${SITE}/llms-full.txt.`}`);
  out.push('');

  out.push('## About');
  out.push('');
  for (const para of list(p.about_paragraphs)) { out.push(inlineMd(para)); out.push(''); }

  out.push('## Pages');
  out.push('');
  out.push(`- [Home](${SITE}/): profile, experience, education, research visits, reviewing`);
  out.push(`- [Publications](${SITE}/publications): all ${d.publications.length} publications with abstracts`);
  out.push(`- [Projects](${SITE}/projects): open-source libraries and research software`);
  out.push(`- [Media & Talks](${SITE}/media): talks, posters, seminars and news`);
  out.push(`- [Blog](${SITE}/blog): articles on Medium`);
  if (p.resume_url) out.push(`- [CV (PDF)](${API}/api/assets/${p.resume_url})`);
  out.push('');

  out.push('## Contact and profiles');
  out.push('');
  for (const s of socialLinks(p)) out.push(`- ${s.platform}: ${s.url}`);
  out.push('');

  out.push('## Experience');
  out.push('');
  for (const e of d.experiences) {
    out.push(`- **${e.role}**, ${e.company} (${[e.period, e.location].filter(Boolean).join(', ')})${full && e.description ? `. ${inlineMd(e.description)}` : ''}`);
  }
  out.push('');

  out.push('## Education');
  out.push('');
  for (const e of d.education) out.push(`- **${e.degree}**, ${e.institution} (${e.period})${e.detail ? `. ${inlineMd(e.detail)}` : ''}`);
  out.push('');

  out.push('## Publications');
  out.push('');
  for (const x of d.publications) out.push(pubMd(x, full));
  out.push('');

  out.push('## Projects and open source');
  out.push('');
  for (const x of d.projects) {
    const links = [x.link ? `[Website](${x.link})` : '', x.github_url ? `[GitHub](${x.github_url})` : ''].filter(Boolean).join(' · ');
    out.push(`- **${x.title}**${x.subtitle ? `: ${x.subtitle}` : ''}.${full && x.description ? ` ${inlineMd(x.description)}` : ''}${links ? ` ${links}` : ''}`);
  }
  out.push('');

  out.push('## Talks and media');
  out.push('');
  for (const m of d.media) {
    out.push(`- **${m.title}** (${[m.source, m.date].filter(Boolean).join(', ')})${full && m.description ? `. ${inlineMd(m.description)}` : ''}`);
  }
  out.push('');

  out.push('## Research visits');
  out.push('');
  for (const v of d.visits) out.push(`- ${v.institution}, ${v.location} (${v.period})${v.supervisor ? `, supervised by ${inlineMd(v.supervisor)}` : ''}`);
  out.push('');

  out.push('## Committees and reviewing');
  out.push('');
  for (const g of SERVICE_GROUPS) {
    const items = d.service.filter((s) => s.category === g.key);
    if (items.length) out.push(`- ${g.label}: ${items.map((s) => `${s.name} ${s.years ?? ''}`.trim()).join('; ')}`);
  }
  out.push('');

  out.push('## Awards');
  out.push('');
  for (const a of d.achievements) out.push(`- ${inlineMd(a.title)}`);
  out.push('');

  out.push('## Expertise');
  out.push('');
  for (const s of d.skills) out.push(`- ${s.category}: ${list(s.items).join(', ')}`);
  out.push('');

  return out.join('\n');
}

export async function renderLlms(context: any, full: boolean): Promise<Response> {
  const data = await loadData((p) => context.waitUntil(p));
  if (!data.profile?.name) return new Response('Content is temporarily unavailable.\n', { status: 503, headers: { 'content-type': 'text/plain; charset=utf-8' } });
  return new Response(llmsText(data, full), {
    headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=300' },
  });
}
