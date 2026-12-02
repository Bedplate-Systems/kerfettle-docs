import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://bedplate-systems.github.io',
  base: '/kerfettle-docs',
  integrations: [
    starlight({
      title: 'Kerfettle',
      editLink: { baseUrl: 'https://github.com/Bedplate-Systems/kerfettle-docs/edit/main' },
      sidebar: [
        { label: 'Start here', items: [{ slug: 'quickstart' }, { slug: 'editor' }] },
        { label: 'Learn Kerfettle', items: [{ slug: 'language' }, { slug: 'buffers' }] },
        { label: 'Reference', items: [{ slug: 'cli' }, { slug: 'embedding' }, { slug: 'performance' }] },
      ],
    }),
  ],
});
