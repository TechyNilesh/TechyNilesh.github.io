import type { APIRoute } from 'astro';
import { SITE } from '../../../lib/schema';

// Paper links from the previous website, forwarded to the new pages.
const OLD: Record<string, string> = {
  'asml-scalable-automl': '2024-asml',
  'depression-identification': '2024-depression-identification',
  'covis-health': '2025-covis-health',
  'lexicon-based-sentiment-analysis': '2021-lexicon-sentiment-analysis',
};
export const getStaticPaths = () => Object.entries(OLD).map(([old, slug]) => ({ params: { old }, props: { slug } }));
export const GET: APIRoute = ({ props }) => {
  const to = `/publications/${props.slug}`;
  return new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Moved</title><link rel="canonical" href="${SITE}${to}"><meta http-equiv="refresh" content="0;url=${to}"></head><body><a href="${to}">This page has moved</a></body></html>`, { headers: { 'content-type': 'text/html' } });
};
