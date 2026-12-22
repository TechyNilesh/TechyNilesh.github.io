import type { APIRoute } from 'astro';
import { getPublications } from '../../lib/site';
import { publicationMd, respond } from '../../lib/markdown';
export const getStaticPaths = async () => (await getPublications()).map((pub) => ({ params: { slug: pub.id }, props: { pub } }));
export const GET: APIRoute = ({ props }) => respond(publicationMd(props.pub));
