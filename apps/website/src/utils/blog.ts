import { createMarkdownProcessor, parseFrontmatter } from '@astrojs/markdown-remark';
import { z } from 'astro/zod';
import { github } from './github';

const REPOSITORY = { owner: 'Polyfrost', repo: 'website' } as const;
const BRANCH = 'release';
const POSTS_PATH = 'apps/website/src/content/blog';
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes
const FETCH_TIMEOUT_MS = 10 * 1000;

export const BLOG_MEDIA_URL = `https://raw.githubusercontent.com/${REPOSITORY.owner}/${REPOSITORY.repo}/${BRANCH}/apps/website/public/media/blog`;

const schema = z.object({
	title: z.string().describe('The title of this blogpost.'),
	description: z.string().describe('Summary of the blogpost. Appears in metadata and the index.'),
	publishDate: z.coerce.date().describe('A date string or YAML publish date that is compatible with JavaScript.'),
	updatedDate: z.coerce.date().optional().describe('A date string or YAML update date that is compatible with JavaScript.'),
	coverImage: z.string().optional().describe('The path to the cover image displayed at the top of the blogpost and index. (preoptimized webp)'),
});

export type BlogPostData = z.infer<typeof schema>;

export interface BlogPost {
	id: string;
	data: BlogPostData;
	html: string;
}

const processor = createMarkdownProcessor({ gfm: true, smartypants: true });

/** Renders posts newest first. An invalid post is logged and left out, so it can't take down the others. */
export async function renderPosts(files: Record<string, string>): Promise<BlogPost[]> {
	const posts = await Promise.all(Object.entries(files).map(async ([name, source]) => {
		try {
			const id = /^([a-z0-9-]+)\.md$/.exec(name)?.[1];
			if (!id)
				throw new Error('File names can only use lowercase letters, numbers and dashes');

			const { frontmatter, content } = parseFrontmatter(source);
			const data = schema.parse(frontmatter);
			const { code } = await (await processor).render(content);
			return { id, data, html: code };
		}
		catch (err) {
			console.error(`[blog] Skipping ${name}:`, err);
			return null;
		}
	}));

	return posts
		.filter(post => post !== null)
		.sort((a, b) => b.data.publishDate.valueOf() - a.data.publishDate.valueOf());
}

function localFiles(): Record<string, string> {
	// Vite can't import names with characters like `#`, so match only the names `renderPosts` accepts.
	const files = import.meta.glob<string>('../content/blog/+([a-z0-9-]).md', { query: '?raw', import: 'default', eager: true });
	return Object.fromEntries(Object.entries(files).map(([path, source]) => [path.split('/').pop()!, source]));
}

async function remoteFiles(): Promise<Record<string, string>> {
	let entries: Array<{ name: string; download_url: string | null }>;
	try {
		const { data } = await github.request('GET /repos/{owner}/{repo}/contents/{path}', {
			...REPOSITORY,
			path: POSTS_PATH,
			ref: BRANCH,
			request: { signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) },
		});
		entries = Array.isArray(data) ? data : [];
	}
	catch (err) {
		// Git doesn't track empty directories, so a blog without posts is a 404.
		if ((err as { status?: number }).status === 404)
			return {};
		throw err;
	}

	return Object.fromEntries(await Promise.all(
		entries
			.filter(entry => entry.name.endsWith('.md') && entry.download_url)
			.map(async ({ name, download_url }) => {
				const res = await fetch(download_url!, { signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) });
				if (!res.ok)
					throw new Error(`Fetch failed: ${res.status} ${res.statusText} for ${download_url}`);
				return [name, await res.text()] as const;
			}),
	));
}

let cache: { posts: BlogPost[]; timestamp: number } | null = null;
let inflight: Promise<BlogPost[]> | null = null;

async function refresh(): Promise<BlogPost[]> {
	let posts: BlogPost[];
	try {
		posts = await renderPosts(await remoteFiles());
	}
	catch (err) {
		console.error('[blog]', err);
		posts = cache?.posts ?? await renderPosts(localFiles());
	}
	cache = { posts, timestamp: Date.now() };
	return posts;
}

export async function getPosts(): Promise<BlogPost[]> {
	// Local files in dev, so a post can be previewed before it is pushed.
	if (import.meta.env.DEV)
		return renderPosts(localFiles());

	if (cache && (Date.now() - cache.timestamp) < CACHE_TTL_MS)
		return cache.posts;

	inflight ??= refresh().finally(() => {
		inflight = null;
	});
	return inflight;
}
