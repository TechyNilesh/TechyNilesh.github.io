import { llmsShort, respond } from '../lib/markdown';
export const GET = async () => respond(await llmsShort(), 'text/plain');
