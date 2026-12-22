import type { APIRoute } from 'astro';
import { getPosts } from '../../lib/site';

export const getStaticPaths = async () =>
  (await getPosts()).filter((p) => p.thumb).map((p) => ({ params: { slug: p.slug }, props: { thumb: p.thumb } }));
export const GET: APIRoute = ({ props }) => new Response(new Uint8Array(props.thumb), { headers: { 'content-type': 'image/webp' } });
