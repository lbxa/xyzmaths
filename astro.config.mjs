// @ts-check
import { defineConfig } from 'astro/config';
import { localManuscripts } from './src/lib/local-manuscripts.mjs';
import cloudflare from '@astrojs/cloudflare';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import svgr from 'vite-plugin-svgr';

const site = 'https://xyzmaths.org';

// https://astro.build/config
export default defineConfig({
	adapter: cloudflare({
		// Render static pages in-process so Bun doesn't wait on a local workerd server.
		prerenderEnvironment: 'node',
		// Let a local production preview use a free inspector port alongside astro dev.
		inspectorPort: process.env.NODE_ENV === 'production' ? 0 : undefined,
	}),
	site,
	prefetch: { prefetchAll: false, defaultStrategy: 'viewport' },
	integrations: [sitemap(), react()],
	vite: {
		// Astro substitutes the configured prefetch strategy when it transforms this module.
		optimizeDeps: { exclude: ['astro/virtual-modules/prefetch.js'] },
		plugins: [
			localManuscripts,
			tailwindcss(),
			svgr({
				include: '**/src/assets/icons/*.svg?react',
				svgrOptions: {
					svgProps: { 'aria-hidden': 'true', focusable: 'false' },
					replaceAttrValues: { '#141B34': 'currentColor' },
				},
			}),
		],
	},
});
