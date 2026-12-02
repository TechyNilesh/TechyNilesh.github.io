import { renderLlms } from '../prerender/render';

export const onRequest = (context: unknown) => renderLlms(context, false);
