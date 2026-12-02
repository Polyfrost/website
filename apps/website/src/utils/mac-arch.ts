export type MacArchitecture = 'ARM' | 'x64';

interface UADataLike {
	getHighEntropyValues?: (hints: string[]) => Promise<{ architecture?: string }>;
}

export function archFromUAData(architecture?: string): MacArchitecture | undefined {
	if (architecture === 'arm')
		return 'ARM';
	if (architecture === 'x86')
		return 'x64';
}

export function archFromRenderer(renderer?: string | null): MacArchitecture | undefined {
	if (!renderer)
		return;
	if (/apple m\d/i.test(renderer))
		return 'ARM';
	if (/intel|amd|radeon|nvidia|geforce/i.test(renderer))
		return 'x64';
}

function getWebGLRenderer(): string | undefined {
	try {
		const gl = document.createElement('canvas').getContext('webgl');
		if (!gl)
			return;
		const ext = gl.getExtension('WEBGL_debug_renderer_info');
		return gl.getParameter(ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER);
	}
	catch {}
}

export async function detectMacArchitecture(): Promise<MacArchitecture | undefined> {
	const uaData = (navigator as Navigator & { userAgentData?: UADataLike }).userAgentData;
	if (uaData?.getHighEntropyValues)
		try {
			const arch = archFromUAData((await uaData.getHighEntropyValues(['architecture'])).architecture);
			if (arch)
				return arch;
		}
		catch {}

	return archFromRenderer(getWebGLRenderer());
}
