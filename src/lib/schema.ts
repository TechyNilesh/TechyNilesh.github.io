import type { CollectionEntry } from 'astro:content';
import { profile, cv } from './site';

// Structured data (schema.org) that search engines and AI agents read.
export const SITE = 'https://nileshverma.com';
const ME = { '@id': `${SITE}/#person` };
const compact = <T extends object>(o: T) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined && v !== '' && !(Array.isArray(v) && !v.length)));

export const person = (image: string) => compact({
  '@type': 'Person', '@id': ME['@id'], name: profile.name, url: `${SITE}/`, image,
  jobTitle: cv.experience[0].role, description: profile.summary,
  email: profile.social.email,
  address: { '@type': 'PostalAddress', addressCountry: profile.location },
  worksFor: { '@type': 'Organization', name: profile.organization, url: 'https://www.waikato.ac.nz/' },
  alumniOf: cv.education.map((e) => ({ '@type': 'CollegeOrUniversity', name: e.institution })),
  knowsAbout: cv.skills['Research Areas'],
  sameAs: Object.values(profile.social).filter((u) => u.startsWith('https:')),
});
export const personRef = { '@type': 'Person', ...ME, name: profile.name, url: `${SITE}/` };
export const website = { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: profile.name, inLanguage: 'en', publisher: ME };

type Pub = CollectionEntry<'publications'>;
export const doiOf = (p: Pub) => p.data.links.DOI?.replace(/^https?:\/\/(dx\.)?doi\.org\//, '');
export const venueName = (p: Pub) => p.data.venue.replace(/\s*\(to appear\)/, '');
const TYPES: Partial<Record<Pub['data']['type'], string>> = { book: 'Book', 'book-chapter': 'Chapter', patent: 'CreativeWork', thesis: 'Thesis' };
export const isSoftware = (p: Pub) => p.data.badge === 'Software';

export const publication = (p: Pub, full = false) => {
  const url = `${SITE}/publications/${p.id}`;
  const doi = doiOf(p);
  return compact({
    '@type': isSoftware(p) ? 'SoftwareSourceCode' : TYPES[p.data.type] ?? 'ScholarlyArticle',
    '@id': url, url, name: p.data.title, headline: p.data.title,
    author: p.data.authors.map((name) => (name === profile.name ? personRef : { '@type': 'Person', name })),
    datePublished: p.data.date,
    isPartOf: { '@type': 'CreativeWork', name: venueName(p) },
    identifier: doi && { '@type': 'PropertyValue', propertyID: 'DOI', value: doi },
    sameAs: Object.values(p.data.links),
    keywords: full ? p.data.keywords : undefined,
    abstract: full ? p.body?.trim() : undefined,
  });
};
export const list = (items: object[]) => ({ '@type': 'ItemList', numberOfItems: items.length, itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, item })) });
