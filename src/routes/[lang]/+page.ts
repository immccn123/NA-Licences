import { SUPPORTED_LOCALES } from '$lib/license';
import type { EntryGenerator } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () => {
	return SUPPORTED_LOCALES.map((lang) => ({ lang }));
};
