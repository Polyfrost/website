import type { APIRoute } from 'astro';
import { BLOG_MEDIA_URL } from '@utils/blog';

export const prerender = false;

// Files present at build time are served from `public` first. This covers images added since the last deploy.
export const GET: APIRoute = ({ request, redirect }) => {
	// `params` is only partly decoded, so keep the path exactly as it was requested.
	const path = new URL(request.url).pathname.replace(/^\/media\/blog\//, '');
	const target = new URL(`${BLOG_MEDIA_URL}/${path}`).href;
	if (!target.startsWith(`${BLOG_MEDIA_URL}/`))
		return new Response('Not Found', { status: 404 });

	return redirect(target, 302);
};
