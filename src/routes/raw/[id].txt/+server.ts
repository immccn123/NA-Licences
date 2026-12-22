import { ALL_LICENSE_IDS, generateLicense, parseLicenseId } from '$lib/license';
import { error } from '@sveltejs/kit';
import type { EntryGenerator, RequestHandler } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () => {
	return ALL_LICENSE_IDS.map((id) => ({ id }));
};

export const GET: RequestHandler = ({ params }) => {
	const config = parseLicenseId(params.id);
	if (!config) {
		error(404, `Unknown NA0 license identifier: ${params.id}`);
	}

	const license = generateLicense(config);
	return new Response(`${license.fullText}\n`, {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8'
		}
	});
};
