import { RenderMode, ServerRoute } from '@angular/ssr';
import { HOME_SECTIONS_DEFAULT } from './services/home-page/home-page.model';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'dashboard/home-section/:key',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () =>
      HOME_SECTIONS_DEFAULT.filter((s) => s.key !== 'banner' && s.key !== 'gallery').map((s) => ({
        key: s.key,
      })),
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
