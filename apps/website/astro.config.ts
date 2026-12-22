import mdx from '@astrojs/mdx';
import node from '@astrojs/node';
import partytown from '@astrojs/partytown';
import sitemap from '@astrojs/sitemap';
import icons from 'astro-icon';

import { defineConfig, envField } from 'astro/config';
import unocss from 'unocss/astro';

// https://astro.build/config
export default defineConfig({
	site: 'https://polyfrost.org',
	adapter: node({
		mode: 'standalone',
	}),
	output: 'static',
	integrations: [
		unocss({
			injectReset: true,
		}),
		mdx(),
		sitemap(),
		partytown(),
		icons({
			svgoOptions: {
				plugins: [],
			},
		}),
	],
	vite: {
		ssr: {
			noExternal: [
				'smartypants',
				'ua-parser-js',
				'@octokit/core',
				'@octokit/plugin-throttling',
				'@astrojs/markdown-remark',
				'@astrojs/rss',
				'rehype-sanitize'
			]
		},
	},
	experimental: {
		contentIntellisense: true,
	},
	redirects: {
		'/discord': 'https://discord.gg/N4qW7TW3dv',
		'/oneclient': '/projects/oneclient',
		'/oneconfig': '/projects/oneconfig',
		'/oneclient-blog': '/blog/oneclient-announcement',
	},
	env: {
		schema: {
			GITHUB_PAT: envField.string({ context: 'server', access: 'secret', optional: true }),
		},
	},
});
