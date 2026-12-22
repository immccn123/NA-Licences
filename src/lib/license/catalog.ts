import type {
	ClauseModifier,
	ExclusionScope,
	LicenseBase,
	LicenseConfig,
	LicensePreset
} from './types';

export const LICENSE_VERSION = '0' as const;
export const LICENSE_PREFIX = `NA${LICENSE_VERSION}` as const;
export const LICENSE_TEXT_REVISION = '2026-12-23 (RC1)' as const;

export const LICENSE_BASES: readonly LicenseBase[] = ['P', 'C', 'N'] as const;
export const EXCLUSION_SCOPES: readonly ExclusionScope[] = ['S1', 'S2', 'S3'] as const;
export const CLAUSE_MODIFIERS: readonly ClauseModifier[] = ['PT', 'DP', 'TM', 'CO'] as const;

export const DEFAULT_CONFIG: LicenseConfig = {
	base: 'N',
	scope: 'S3',
	patents: true,
	directProduct: true,
	tdmBan: false,
	coolingOff: true
};

/**
 * Formats a LicenseConfig into its canonical, deterministic ID:
 * NA0-<BASE>-<SCOPE>[-PT][-DP][-TM][-CO]
 */
export function formatLicenseId(config: LicenseConfig): string {
	const parts: string[] = [LICENSE_PREFIX, config.base, config.scope];
	if (config.patents) parts.push('PT');
	if (config.directProduct) parts.push('DP');
	if (config.tdmBan) parts.push('TM');
	if (config.coolingOff) parts.push('CO');
	return parts.join('-');
}

/**
 * Parses a canonical or case-insensitive NA0 license ID into a LicenseConfig.
 * Returns null if the ID is invalid or not in canonical format.
 */
export function parseLicenseId(id: string): LicenseConfig | null {
	if (!id || typeof id !== 'string') return null;
	const normalized = id.trim().toUpperCase();
	const parts = normalized.split('-');
	if (parts.length < 3 || parts.length > 7) return null;

	const [prefix, baseRaw, scopeRaw, ...rest] = parts;
	if (prefix !== LICENSE_PREFIX) return null;
	if (!LICENSE_BASES.includes(baseRaw as LicenseBase)) return null;
	if (!EXCLUSION_SCOPES.includes(scopeRaw as ExclusionScope)) return null;

	const seen = new Set<string>();
	for (const token of rest) {
		if (!CLAUSE_MODIFIERS.includes(token as ClauseModifier)) return null;
		if (seen.has(token)) return null;
		seen.add(token);
	}

	const config: LicenseConfig = {
		base: baseRaw as LicenseBase,
		scope: scopeRaw as ExclusionScope,
		patents: seen.has('PT'),
		directProduct: seen.has('DP'),
		tdmBan: seen.has('TM'),
		coolingOff: seen.has('CO')
	};

	// Enforce canonical modifier ordering
	if (formatLicenseId(config) !== normalized) {
		return null;
	}

	return config;
}

export function isValidLicenseId(id: string): boolean {
	return parseLicenseId(id) !== null;
}

/**
 * Curated NA0 presets covering common protection profiles
 */
export const LICENSE_PRESETS: readonly LicensePreset[] = [
	{
		slug: 'nacl',
		id: 'NA0-N-S3-PT-DP-CO',
		config: {
			base: 'N',
			scope: 'S3',
			patents: true,
			directProduct: true,
			tdmBan: false,
			coolingOff: true
		},
		badgeColor: 'crimson',
		inspiredBy: 'NaCl (Non-Anthropic Copyleft License)'
	},
	{
		slug: 'permissive-tdm',
		id: 'NA0-P-S1-TM',
		config: {
			base: 'P',
			scope: 'S1',
			patents: false,
			directProduct: false,
			tdmBan: true,
			coolingOff: false
		},
		badgeColor: 'blue',
		inspiredBy: 'Permissive + Flow-Down + TDM Opt-Out'
	},
	{
		slug: 'permissive-patents',
		id: 'NA0-P-S1-PT-TM',
		config: {
			base: 'P',
			scope: 'S1',
			patents: true,
			directProduct: false,
			tdmBan: true,
			coolingOff: false
		},
		badgeColor: 'emerald',
		inspiredBy: 'Permissive + Patents + TDM Opt-Out'
	},
	{
		slug: 'copyleft-shield',
		id: 'NA0-C-S2-PT-DP-TM',
		config: {
			base: 'C',
			scope: 'S2',
			patents: true,
			directProduct: true,
			tdmBan: true,
			coolingOff: false
		},
		badgeColor: 'amber',
		inspiredBy: 'Copyleft + Supply Chain & TDM Shield'
	},
	{
		slug: 'fortress',
		id: 'NA0-N-S3-PT-DP-TM-CO',
		config: {
			base: 'N',
			scope: 'S3',
			patents: true,
			directProduct: true,
			tdmBan: true,
			coolingOff: true
		},
		badgeColor: 'crimson',
		inspiredBy: 'NA0 Maximum Protection'
	},
	{
		slug: 'minimal',
		id: 'NA0-P-S1',
		config: {
			base: 'P',
			scope: 'S1',
			patents: false,
			directProduct: false,
			tdmBan: false,
			coolingOff: false
		},
		badgeColor: 'blue',
		inspiredBy: 'Minimal Permissive Exclusion'
	}
] as const;

export function findPresetById(id: string): LicensePreset | null {
	return LICENSE_PRESETS.find((p) => p.id === id) ?? null;
}

/**
 * Exhaustively enumerates all 3 * 3 * 2^4 = 144 valid NA0 license combinations.
 */
export function generateAllLicenseConfigs(): { id: string; config: LicenseConfig }[] {
	const results: { id: string; config: LicenseConfig }[] = [];
	const bools = [false, true] as const;

	for (const base of LICENSE_BASES) {
		for (const scope of EXCLUSION_SCOPES) {
			for (const patents of bools) {
				for (const directProduct of bools) {
					for (const tdmBan of bools) {
						for (const coolingOff of bools) {
							const config: LicenseConfig = {
								base,
								scope,
								patents,
								directProduct,
								tdmBan,
								coolingOff
							};
							results.push({ id: formatLicenseId(config), config });
						}
					}
				}
			}
		}
	}

	return results;
}

export const ALL_LICENSES = generateAllLicenseConfigs();
export const ALL_LICENSE_IDS: readonly string[] = ALL_LICENSES.map((item) => item.id);

/**
 * Returns neighboring license IDs that differ by exactly one dimension or toggle,
 * useful for browsing related pre-rendered license pages.
 */
export function getNeighborLicenseIds(config: LicenseConfig): { labelKey: string; id: string }[] {
	const neighbors: { labelKey: string; id: string }[] = [];

	// Base variations
	for (const base of LICENSE_BASES) {
		if (base !== config.base) {
			neighbors.push({ labelKey: `base_${base}`, id: formatLicenseId({ ...config, base }) });
		}
	}
	// Scope variations
	for (const scope of EXCLUSION_SCOPES) {
		if (scope !== config.scope) {
			neighbors.push({ labelKey: `scope_${scope}`, id: formatLicenseId({ ...config, scope }) });
		}
	}
	// Toggle flips
	neighbors.push({
		labelKey: config.patents ? 'remove_PT' : 'add_PT',
		id: formatLicenseId({ ...config, patents: !config.patents })
	});
	neighbors.push({
		labelKey: config.directProduct ? 'remove_DP' : 'add_DP',
		id: formatLicenseId({ ...config, directProduct: !config.directProduct })
	});
	neighbors.push({
		labelKey: config.tdmBan ? 'remove_TM' : 'add_TM',
		id: formatLicenseId({ ...config, tdmBan: !config.tdmBan })
	});
	neighbors.push({
		labelKey: config.coolingOff ? 'remove_CO' : 'add_CO',
		id: formatLicenseId({ ...config, coolingOff: !config.coolingOff })
	});

	return neighbors;
}

/**
 * Computes a normalized strictness score (0 - 100) for UI visual meters.
 */
export function getStrictnessScore(config: LicenseConfig): number {
	let score = 0;
	if (config.base === 'P') score += 12;
	if (config.base === 'C') score += 26;
	if (config.base === 'N') score += 36;

	if (config.scope === 'S1') score += 12;
	if (config.scope === 'S2') score += 22;
	if (config.scope === 'S3') score += 32;

	if (config.patents) score += 8;
	if (config.directProduct) score += 10;
	if (config.tdmBan) score += 8;
	if (config.coolingOff) score += 6;

	return Math.min(100, score);
}
