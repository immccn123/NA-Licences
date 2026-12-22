import {
	ALL_LICENSE_IDS,
	SUPPORTED_LOCALES,
	generateLicense,
	getNeighborLicenseIds,
	parseLicenseId
} from '$lib/license';
import { error } from '@sveltejs/kit';
import type { EntryGenerator, PageLoad } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () => {
	const result: { lang: string; id: string }[] = [];
	for (const lang of SUPPORTED_LOCALES) {
		for (const id of ALL_LICENSE_IDS) {
			result.push({ lang, id });
		}
	}
	return result;
};

export const load: PageLoad = ({ params }) => {
	const config = parseLicenseId(params.id);
	if (!config) {
		error(404, `Unknown NA0 license identifier: ${params.id}`);
	}

	const license = generateLicense(config);
	const neighbors = getNeighborLicenseIds(config);

	return {
		config,
		license,
		neighbors
	};
};
