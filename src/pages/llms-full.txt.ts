import { llmsFull, respond } from '../lib/markdown';
export const GET = async () => respond(await llmsFull(), 'text/plain');
