import type { CollectionEntry } from 'astro:content';
import { profile, cv, getPublications, getProjects, getMedia, getPosts, formatDate } from './site';
import { SITE } from './schema';

// Plain Markdown versions of the pages, for AI agents and other tools.
const linkText = (l: Record<string, string>) => Object.entries(l).map(([k, u]) => ` [${k}](${u})`).join('');
const body = (e: { body?: string }) => (e.body?.trim() ? `\n  ${e.body.trim().replace(/\s+/g, ' ')}` : '');
const section = (title: string, lines: string[]) => `## ${title}\n\n${lines.join('\n')}\n`;
const slug = (id: string) => id.replace(/\/index$/, '');

const about = () => [`# ${profile.name}\n\n> ${profile.title}, ${profile.organization} (${profile.location}). ${profile.summary}\n`, `## About\n\n${profile.about.join('\n\n')}\n`,
  section('Contact and profiles', [...Object.entries(profile.social).map(([k, u]) => `- ${k}: ${u}`), `- CV (PDF): ${SITE}/cv.pdf`])];
const expertise = () => section('Expertise', Object.entries(cv.skills).map(([k, v]) => `- ${k}: ${v.join(', ')}`));
const career = () => [
  section('Experience', cv.experience.map((e) => `- **${e.role}**, ${e.company} (${e.period})${e.description ? `. ${e.description}` : ''}`)),
  section('Education', cv.education.map((e) => `- **${e.degree}**, ${e.institution} (${e.period})${e.detail ? `. ${e.detail}` : ''}`)),
  section('Research visits', cv.visits.map((v) => `- ${v.institution}, ${v.location} (${v.period})${v.supervisor ? `, hosted by ${v.supervisor}` : ''}`)),
  section('Academic service', Object.entries(cv.service).map(([k, v]) => `- ${k}: ${v.join('; ')}`)),
  section('Awards', cv.awards.map((a) => `- ${a}`)), expertise(),
  section('Certifications', cv.certifications.map((c) => `- ${c.name}, ${c.provider} (${c.year})`)),
];
type Pub = CollectionEntry<'publications'>;
const pubLine = (p: Pub, abstract: boolean) => `- **[${p.data.title}](${SITE}/publications/${p.id})**. ${p.data.authors.join(', ')}. *${p.data.venue}*, ${p.data.date.slice(0, 4)}.${linkText(p.data.links)}${abstract ? body(p) : ''}`;
const publications = async (abstract: boolean) => section('Publications', (await getPublications()).map((p) => pubLine(p, abstract)));
const projects = async (full: boolean) => section('Projects', (await getProjects()).map((p) => `- **${p.data.title}**${p.data.subtitle ? `: ${p.data.subtitle}` : ''}.${linkText(p.data.links)}${full ? body(p) : ''}`));
const media = async (full: boolean) => section('Talks and media', (await getMedia()).map((m) => `- **[${m.data.title}](${SITE}/media#${slug(m.id)})** (${formatDate(m.data.date)})${linkText(m.data.links)}${full ? body(m) : ''}`));
const blog = async () => section('Blog', (await getPosts()).map((p) => `- [${p.title}](${p.link}) (${formatDate(p.date)}): ${p.summary}`));

export const pages: Record<string, () => Promise<string[]>> = {
  index: async () => [...about(), section('Research areas', cv.skills['Research Areas'].map((a) => `- ${a}`)), await media(false), section('Selected publications', (await getPublications()).filter((p) => p.data.selected).map((p) => pubLine(p, false)))],
  publications: async () => [`# Publications by ${profile.name}\n`, await publications(true)],
  projects: async () => [`# Projects by ${profile.name}\n`, await projects(true)],
  media: async () => [`# Talks and media, ${profile.name}\n`, await media(true)],
  blog: async () => [`# Blog posts by ${profile.name}\n`, await blog()],
  cv: async () => [`# CV of ${profile.name}\n\nPDF: ${SITE}/cv.pdf\n`, ...career()],
};
export const publicationMd = (p: Pub) => [`# ${p.data.title}\n`,
  [`- Authors: ${p.data.authors.join(', ')}`, `- Venue: ${p.data.venue}`, `- Date: ${p.data.date}`, `- Page: ${SITE}/publications/${p.id}`, ...Object.entries(p.data.links).map(([k, u]) => `- ${k}: ${u}`), p.data.keywords.length ? `- Keywords: ${p.data.keywords.join(', ')}` : ''].filter(Boolean).join('\n') + '\n',
  p.body?.trim() ? `## Abstract\n\n${p.body.trim()}\n` : ''].filter(Boolean);

const DESCRIPTIONS: Record<string, string> = { index: 'bio, research areas, news, selected papers', publications: 'every paper with its abstract', projects: 'open-source tools and products', media: 'talks, posters and news', blog: 'articles on Medium', cv: 'experience, education, service, awards' };
export const llmsShort = async () => [...about(),
  section('Pages in Markdown', [...Object.entries(DESCRIPTIONS).map(([k, d]) => `- [${k === 'index' ? 'Home' : k}](${SITE}/${k}.md): ${d}`), `- [Everything in one file](${SITE}/llms-full.txt)`]),
  await publications(false), await projects(false), await media(false)];
export const llmsFull = async () => [...about(), ...career(), await publications(true), await projects(true), await media(true), await blog()];

export const respond = (parts: string[], type = 'text/markdown') => new Response(parts.join('\n'), { headers: { 'content-type': `${type}; charset=utf-8` } });
