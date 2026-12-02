import { renderPage } from '../prerender/render';

export const onRequest = (context: unknown) => renderPage(context, 'publications');
