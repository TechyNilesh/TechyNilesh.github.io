import type { APIRoute } from 'astro';
import { pages, respond } from '../lib/markdown';
export const getStaticPaths = () => Object.keys(pages).map((page) => ({ params: { page } }));
export const GET: APIRoute = async ({ params }) => respond(await pages[params.page!]());
