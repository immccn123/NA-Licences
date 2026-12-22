export type LicenseBase = 'P' | 'C' | 'N';
export type ExclusionScope = 'S1' | 'S2' | 'S3';
export type ClauseModifier = 'PT' | 'DP' | 'TM' | 'CO';

export interface LicenseConfig {
	base: LicenseBase;
	scope: ExclusionScope;
	patents: boolean; // PT - Patent License & Retaliation
	directProduct: boolean; // DP - Direct Product Rule & Anti-Evasion
	tdmBan: boolean; // TM - TDM Opt-Out & Automated Crawler Prohibition
	coolingOff: boolean; // CO - 45-Day Cooling-Off Period
}

export interface LicensePersonalization {
	year?: string;
	holder?: string;
}

export interface LicensePreset {
	slug: string;
	id: string;
	config: LicenseConfig;
	badgeColor: 'crimson' | 'blue' | 'emerald' | 'amber';
	inspiredBy: string;
}

export interface GeneratedSection {
	number: number;
	key:
		| 'definitions'
		| 'grant'
		| 'patents'
		| 'conditions'
		| 'tdm'
		| 'extended'
		| 'termination'
		| 'disclaimer'
		| 'severability';
	title: string;
	body: string;
}

export interface GeneratedLicense {
	id: string;
	spdxRef: string;
	version: '0';
	textRevision: string;
	config: LicenseConfig;
	presetSlug: string | null;
	officialTitle: string;
	shortTitle: string;
	sections: GeneratedSection[];
	fullText: string;
	howToApply: string;
	fullDocumentWithGuide: string;
	sourceHeader: string;
	readmeBadgeMarkdown: string;
	robotsTxtSnippet: string;
}

export type Locale = 'en' | 'zh' | 'ja';
export const SUPPORTED_LOCALES: readonly Locale[] = ['en', 'zh', 'ja'] as const;
