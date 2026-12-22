import type { APIRoute } from 'astro';
import { BLOG_MEDIA_URL } from '@utils/blog';

export const prerender = false;

// Files present at build time are served from `public` first. This covers images added since the last deploy.
export const GET: APIRoute = ({ params, redirect }) => {
	const segments = (params.path ?? '').split('/');
	if (segments.some(segment => ['', '.', '..'].includes(segment)))
		return new Response('Not Found', { status: 404 });

	return redirect(`${BLOG_MEDIA_URL}/${segments.map(encodeURIComponent).join('/')}`, 302);
};
