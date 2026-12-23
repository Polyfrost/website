import type { APIRoute } from 'astro';
import rss from '@astrojs/rss';
import { getPosts } from '@utils/blog';

export const prerender = false;

function formatDate(date: Date) {
	date.setUTCHours(0);
	return date;
}

export const GET: APIRoute = async (context) => {
	const posts = await getPosts();

	return rss({
		title: 'Polyfrost Blog',
		description: 'Recieve Polyfrost updates here',
		site: context.site!.href,
		xmlns: { media: 'http://search.yahoo.com/mrss/' },
		items: posts.map(post => ({
			...post.data,
			title: post.data.title,
			description: post.data.description,
			pubDate: formatDate(new Date(post.data.publishDate)),
			link: `/blog/${post.id}/`,
			// PolyPlus shows this image in its in-game news.
			customData: post.data.coverImage && `<media:thumbnail url="${new URL(post.data.coverImage, context.site).href}"/>`,
		})),
	});
};
