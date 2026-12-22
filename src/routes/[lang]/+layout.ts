import { getDictionary, isSupportedLocale } from '$lib/i18n';
import { error } from '@sveltejs/kit';
import type { LayoutLoad } from './$types';

export const prerender = true;

export const load: LayoutLoad = ({ params }) => {
	if (!isSupportedLocale(params.lang)) {
		error(404, `Unsupported locale: ${params.lang}`);
	}
	const locale = params.lang;
	return {
		locale,
		dict: getDictionary(locale)
	};
};
