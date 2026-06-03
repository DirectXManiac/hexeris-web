// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// hexeris.io — apex custom domain on GitHub Pages, so base stays '/'.
export default defineConfig({
  site: 'https://hexeris.io',
  integrations: [
    starlight({
      title: 'HxEngine',
      description:
        'HxEngine — a C#/.NET 9 game engine with a deferred PBR renderer, Avalonia editor, Jolt physics and a node-graph toolchain.',
      logo: {
        src: './src/assets/logo-mark.svg',
        alt: 'HxEngine',
        replacesTitle: false,
      },
      favicon: '/brand/HxEngine.ico',
      customCss: [
        '@fontsource/space-grotesk/400.css',
        '@fontsource/space-grotesk/500.css',
        '@fontsource/space-grotesk/600.css',
        '@fontsource/space-grotesk/700.css',
        '@fontsource/jetbrains-mono/400.css',
        '@fontsource/jetbrains-mono/500.css',
        './src/styles/brand.css',
        './src/styles/starlight-theme.css',
      ],
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/DirectXManiac/HxEngine',
        },
      ],
      sidebar: [
        {
          label: 'Overview',
          items: [
            { label: 'Introduction', slug: 'docs' },
            { label: 'Getting Started', slug: 'docs/getting-started' },
            { label: 'Architecture', slug: 'docs/architecture' },
          ],
        },
        {
          label: 'Guides',
          items: [
            { label: 'Your First Project', slug: 'docs/guides/first-project' },
            { label: 'Editor Tour', slug: 'docs/guides/editor-tour' },
          ],
        },
        {
          label: 'Engine Systems',
          items: [
            { label: 'Overview', slug: 'docs/systems' },
            { label: 'Rendering', slug: 'docs/systems/rendering' },
            { label: 'Physics', slug: 'docs/systems/physics' },
            { label: 'Animation', slug: 'docs/systems/animation' },
            { label: 'Audio', slug: 'docs/systems/audio' },
          ],
        },
      ],
    }),
  ],
});
