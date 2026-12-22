import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { readFile } from 'node:fs/promises';
import { getCollection } from 'astro:content';
import type { ImageMetadata } from 'astro';
import { parse } from 'yaml';
import sharp from 'sharp';
import profileRaw from '../data/profile.yaml?raw';
import cvRaw from '../data/cv.yaml?raw';
import savedPosts from '../data/blog.json';

const run = promisify(execFile);

export interface Profile {
  name: string; title: string; organization: string; location: string; summary: string;
  about: string[]; social: Record<string, string>;
}
export interface Cv {
  experience: { role: string; company: string; period: string; location?: string; description?: string }[];
  education: { degree: string; institution: string; period: string; detail?: string }[];
  visits: { institution: string; location: string; period: string; supervisor?: string; supervisor_url?: string }[];
  service: Record<string, string[]>;
  awards: string[];
  skills: Record<string, string[]>;
  certifications: { name: string; provider: string; year: string; link?: string }[];
}
export const profile: Profile = parse(profileRaw);
export const cv: Cv = parse(cvRaw);

// Newest first; same date falls back to the file name.
const newest = <T extends { id: string; data: { date: string } }>(a: T, b: T) =>
  b.data.date.localeCompare(a.data.date) || a.id.localeCompare(b.id);
export const getPublications = async () => (await getCollection('publications')).sort(newest);
export const getMedia = async () => (await getCollection('media')).sort(newest);
export const getProjects = async () => (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);

// Every picture placed in a media or project folder is picked up, in file name order.
const files = import.meta.glob<{ default: ImageMetadata }>('../content/{media,projects}/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', { eager: true });
export function imagesFor(collection: 'media' | 'projects', id: string): ImageMetadata[] {
  const slug = id.replace(/\/index$/, '');
  return Object.keys(files).filter((k) => k.startsWith(`../content/${collection}/${slug}/`)).sort().map((k) => files[k].default);
}

// Project pages: src/content/project-pages/<paper file name>/, with optional video.mp4, video-mobile.mp4 and poster.jpg.
export const getProjectPage = async (paper: string) =>
  (await getCollection('projectPages')).find((p) => p.id.replace(/\/index$/, '') === paper);
const videoFiles = import.meta.glob<string>('../content/project-pages/*/{video,video-mobile}.mp4', { query: '?url', import: 'default', eager: true });
const posterFiles = import.meta.glob<{ default: ImageMetadata }>('../content/project-pages/*/poster.jpg', { eager: true });
export function videosFor(id: string) {
  const dir = `../content/project-pages/${id.replace(/\/index$/, '')}`;
  return { wide: videoFiles[`${dir}/video.mp4`], mobile: videoFiles[`${dir}/video-mobile.mp4`], poster: posterFiles[`${dir}/poster.jpg`]?.default.src };
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export function formatDate(d: string): string {
  const [y, m, day] = d.split('-');
  return [day && Number(day), m && MONTHS[Number(m) - 1], y].filter(Boolean).join(' ');
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// **bold** and [text](url) for the YAML files.
export const inline = (s: string) => esc(s)
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/\[([^\]]+)\]\(((?:https?:|mailto:)[^)\s]+)\)/g, '<a href="$2">$1</a>');

export interface Post { title: string; link: string; date: string; summary: string; image?: string }
const clean = (s: string) => s.replace(/^<!\[CDATA\[|\]\]>$/g, '').replace(/<[^>]*>/g, ' ')
  .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
  .replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
  .replace(/Continue reading on Medium »/, '').replace(/\s+/g, ' ').trim();

// Read Medium while building. If Medium does not answer, use the saved copy so the build never breaks.
async function readPosts(): Promise<Post[]> {
  try {
    // curl with retries, because Medium often drops connections from scripts.
    const { stdout: xml } = await run('curl', ['-sSfL', '--retry', '3', '--retry-all-errors', '--max-time', '10', '-A', 'Mozilla/5.0', 'https://medium.com/feed/@techynilesh'], { maxBuffer: 20_000_000 });
    const posts = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, item]) => {
      const tag = (n: string) => item.match(new RegExp(`<${n}[^>]*>([\\s\\S]*?)</${n}>`))?.[1].trim() ?? '';
      const link = clean(tag('link')).split('?')[0];
      if (!link.startsWith('https://')) throw new Error('unexpected link');
      const text = clean(tag('description'));
      const image = tag('description').match(/<img[^>]+src="(https:\/\/cdn-images-1\.medium\.com\/[^"]+)"/)?.[1] ?? '';
      return { image, title: clean(tag('title')), link, date: new Date(clean(tag('pubDate'))).toISOString().slice(0, 10), summary: text.length > 220 ? text.slice(0, 217).replace(/\s\S*$/, '') + '…' : text };
    });
    if (!posts.length) throw new Error('no posts');
    return posts;
  } catch (e) {
    console.warn(`[blog] using saved posts: ${(e as Error).message}`);
    return savedPosts;
  }
}

// Covers saved in src/data/blog-covers are used first. New ones are downloaded and shrunk while building;
// one that fails is left out.
export interface PostWithThumb extends Post { slug: string; thumb?: Buffer }
async function loadPosts(): Promise<PostWithThumb[]> {
  return Promise.all((await readPosts()).map(async (p) => {
    const slug = p.link.split('/').pop()!;
    const saved = await readFile(`src/data/blog-covers/${slug}.webp`).catch(() => undefined);
    if (saved) return { ...p, slug, thumb: saved };
    if (!p.image) return { ...p, slug };
    try {
      const { stdout } = await run('curl', ['-sSfL', '--retry', '3', '--retry-all-errors', '--max-time', '15', p.image], { encoding: 'buffer', maxBuffer: 20_000_000 });
      return { ...p, slug, thumb: await sharp(stdout).resize(480, 270, { fit: 'cover' }).webp({ quality: 78 }).toBuffer() };
    } catch (e) {
      console.warn(`[blog] no cover for ${slug}: ${(e as Error).message}`);
      return { ...p, slug };
    }
  }));
}
let posts: Promise<PostWithThumb[]> | undefined;
export const getPosts = () => (posts ??= loadPosts());
