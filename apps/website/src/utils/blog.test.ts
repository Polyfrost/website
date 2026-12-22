import { expect, it, vi } from 'vitest';
import { renderPosts } from './blog';

it('renders posts newest first and skips invalid ones', async () => {
	const error = vi.spyOn(console, 'error').mockImplementation(() => {});
	const post = (title: string, date: string) => `---\ntitle: "${title}"\ndescription: "d"\npublishDate: "${date}"\n---\n**${title}**\n`;

	const posts = await renderPosts({
		'old.md': post('Old', 'Jul 04 2025'),
		'broken.md': '---\ntitle: "No date"\n---\n',
		'Bad #1.md': post('Bad', 'Dec 24 2026'),
		'new.md': post('New', 'Dec 23 2026'),
	});

	expect(posts.map(p => p.id)).toEqual(['new', 'old']);
	expect(posts[0]!.html).toContain('<strong>New</strong>');
	expect(error).toHaveBeenCalledTimes(2);
});
