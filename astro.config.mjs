import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import starlight from '@astrojs/starlight';
import grammar from './src/syntax/kerfettle.tmLanguage.json' with { type: 'json' };

export default defineConfig({
  site: 'https://bedplate-systems.github.io',
  base: '/kerfettle-docs',
  integrations: [
    react(),
    starlight({
      title: 'Kerfettle',
      logo: { src: './src/assets/kerfettle.svg' },
      favicon: '/favicon.svg',
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/Bedplate-Systems/kerfettle' }],
      components: { Hero: './src/components/HomeHero.astro' },
      customCss: [
        '@fontsource-variable/geist',
        '@fontsource-variable/geist-mono',
        './src/styles/theme.css',
        './src/styles/landing.css',
        './src/styles/playground.css',
      ],
      expressiveCode: {
        themes: ['github-light', 'github-dark-dimmed'],
        shiki: { langs: [{ ...grammar, name: 'kerfettle', displayName: 'Kerfettle' }] },
      },
      editLink: { baseUrl: 'https://github.com/Bedplate-Systems/kerfettle-docs/edit/main' },
      sidebar: [
        { label: 'Start here', items: [{ slug: 'quickstart' }, { slug: 'playground' }, { slug: 'editor' }] },
        { label: 'Learn Kerfettle', items: [{ slug: 'language' }, { slug: 'structs' }, { slug: 'buffers' }] },
        { label: 'Reference', items: [{ slug: 'cli' }, { slug: 'embedding' }, { slug: 'performance' }] },
      ],
    }),
  ],
});
