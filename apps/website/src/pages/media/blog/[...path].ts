import type { APIRoute } from 'astro';
import { BLOG_MEDIA_URL } from '@utils/blog';

export const prerender = false;

// Files present at build time are served from `public` first. This covers images added since the last deploy.
export const GET: APIRoute = ({ params, redirect }) => {
	const path = params.path ?? '';
	if (!/^(?:[\w-][\w.-]*\/)*[\w-][\w.-]*$/.test(path))
		return new Response('Not Found', { status: 404 });

	return redirect(`${BLOG_MEDIA_URL}/${path}`, 302);
};
