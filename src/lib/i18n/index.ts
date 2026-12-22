import { SUPPORTED_LOCALES, type Locale } from '$lib/license';
import { en } from './en';
import { ja } from './ja';
import type { Dictionary } from './types';
import { zh } from './zh';

export type { Dictionary };

const DICTIONARIES: Record<Locale, Dictionary> = {
	en,
	zh,
	ja
};

export function isSupportedLocale(value: string): value is Locale {
	return (SUPPORTED_LOCALES as readonly string[]).includes(value);
}

export function getDictionary(locale: Locale): Dictionary {
	return DICTIONARIES[locale] ?? en;
}

export function getAllLocales(): readonly Locale[] {
	return SUPPORTED_LOCALES;
}

export function switchLocalePath(currentPathname: string, targetLocale: Locale): string {
	const segments = currentPathname.split('/').filter(Boolean);
	if (segments.length === 0) {
		return `/${targetLocale}`;
	}
	if (isSupportedLocale(segments[0])) {
		segments[0] = targetLocale;
		return `/${segments.join('/')}`;
	}
	return `/${targetLocale}/${segments.join('/')}`;
}
