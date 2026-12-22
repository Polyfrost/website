import { expect, it, vi } from 'vitest';
import { renderPosts } from './blog';

it('renders posts newest first and skips invalid ones', async () => {
	const error = vi.spyOn(console, 'error').mockImplementation(() => {});
	const post = (title: string, date: string) => `---\ntitle: "${title}"\ndescription: "d"\npublishDate: "${date}"\n---\n**${title}**\n`;

	const posts = await renderPosts({
		'old.md': post('Old', 'Jul 04 2025'),
		'broken.md': '---\ntitle: "No date"\n---\n',
		'100% New.md': post('New', 'Dec 23 2026'),
	});

	expect(posts.map(p => p.id)).toEqual(['100-new', 'old']);
	expect(posts[0]!.html).toContain('<strong>New</strong>');
	expect(error).toHaveBeenCalledOnce();
});
