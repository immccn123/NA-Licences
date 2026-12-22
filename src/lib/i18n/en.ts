import type { Dictionary } from './types';

export const en: Dictionary = {
	locale: 'en',
	localeName: 'English',
	localeShort: 'EN',
	htmlLang: 'en',
	meta: {
		siteName: 'NA-Licenses',
		tagline: 'Non-Anthropic License Chooser (NA0)',
		description:
			'Answer a few simple questions to pick a modular Non-Anthropic license (NA0).'
	},
	nav: {
		chooser: 'Chooser',
		compare: 'Compare',
		index: 'Index'
	},
	wizard: {
		title: 'Choose a Non-Anthropic License',
		subtitle: 'Answer 4 quick questions to generate a tailored NA0 license.',
		quickStartLabel: 'Or start from a preset:',
		stepOf: 'Step {current} of {total}',
		back: 'Back',
		next: 'Continue',
		finish: 'View License',
		startOver: 'Start over',
		livePreviewTitle: 'Your license so far',
		livePreviewHint: 'Updates automatically as you answer.',
		openLicensePage: 'Open full license page',
		questions: {
			base: {
				stepLabel: 'Sharing',
				question: 'Must derivatives be shared under the same license?',
				helper: 'Decides how non-Excluded users can redistribute or host your work.'
			},
			scope: {
				stepLabel: 'Exclusion',
				question: 'Who should be excluded from using this work?',
				helper: 'Under S1 and S2, Claude users may still use this Work with other tools, but may never submit any portion of it to Claude or Claude Code (even under Zero Data Retention; knowingly doing so forfeits automatic reinstatement). S3 excludes qualifying Claude users themselves. Passive index funds and unrelated cloud users are always exempted.'
			},
			legal: {
				stepLabel: 'Patents & Outputs',
				question: 'Add patent protection or output restrictions?',
				helper: 'Optional legal clauses drawn from NaCl and Apache-style licenses.',
				patentsQ: 'Include an express patent license with litigation retaliation?',
				patentsHelp: 'Grants patent rights to non-Excluded users for the Work as distributed (not third-party derivatives) and revokes rights if they sue over patents.',
				directProductQ: 'Enable the Anthropic Direct Product Rule (DP)?',
				directProductHelp: 'Prohibits knowingly supplying Excluded Entities with software, model weights, datasets, and other outputs directly created using the Work, extending one generation to outputs of qualifying production tools. Covers indirect supply, specific end uses, and intentional evasion even when outputs contain no code from the Work.',
				directProductMoreLabel: 'More details',
				directProductMoreDetail: 'Does not cascade indefinitely through ordinary supply chains; general public release imposes no general user-screening duty. Special authorization requests are subject to a presumption of denial.'
			},
			ai: {
				stepLabel: 'TDM & Cooling-Off',
				question: 'Add statutory EU TDM reservation or a cooling-off period?',
				helper: 'Anthropic crawlers are already excluded by the base scope; these add statutory TDM opt-out and exit waiting rules.',
				tdmQ: 'Add formal EU TDM rights reservation (DSM Art. 4(3))?',
				tdmHelp: 'Expressly reserves Text & Data Mining rights under EU DSM Art. 4(3) and equivalent opt-out regimes where permitted by law.',
				coolingOffQ: 'Require a 45-day cooling-off period?',
				coolingOffHelp: 'Former Excluded Entities remain excluded for 45 days after all ties end.'
			},
			done: {
				stepLabel: 'Result',
				heading: 'Your NA0 license is ready',
				subheading: 'Copy, download, or open its permanent reference page.',
				optionalMeta: 'Optional copyright details',
				yearLabel: 'Year',
				holderLabel: 'Copyright holder',
				holderPlaceholder: 'Your Name or Organization'
			}
		},
		yes: 'Yes',
		no: 'No',
		excludedTag: 'Excluded',
		notExcludedTag: 'Not excluded'
	},
	presets: {
		nacl: { name: 'NaCl', short: 'NaCl Original' },
		'permissive-tdm': { name: 'Permissive + TDM', short: 'Permissive + TDM' },
		'permissive-patents': { name: 'Permissive + Patents + TDM', short: 'Permissive + Patents + TDM' },
		'copyleft-shield': { name: 'Supply Shield', short: 'Copyleft + Supply' },
		fortress: { name: 'Fortress', short: 'Max Protection' },
		minimal: { name: 'Minimal', short: 'Lightweight' }
	},
	bases: {
		P: {
			code: 'P',
			name: 'Permissive + Flow-Down',
			answer: 'No — allow permissive or closed reuse',
			summary: 'Non-Excluded users may sublicense freely, as long as the Anthropic exclusion flows down.'
		},
		C: {
			code: 'C',
			name: 'Copyleft (Share-Alike)',
			answer: 'Yes — distributed derivatives must use this exact license',
			summary: 'Requires keeping the same license and sharing source when distributing.'
		},
		N: {
			code: 'N',
			name: 'Network Copyleft',
			answer: 'Yes — including remote SaaS & API services (NaCl / AGPL style)',
			summary: 'Full Share-Alike plus source disclosure when deployed over a network.'
		}
	},
	scopes: {
		S1: {
			code: 'S1',
			name: 'Core & AI Pipelines',
			layerTitle: 'Anthropic, PBC, Affiliates, Staff & AI Pipelines',
			layerItems: 'Core entity, restructuring successors, controlling affiliates, current personnel, automated crawlers & training pipelines, and direct proxies.',
			summary: 'Focused scope targeting core corporate entities and automated pipelines.'
		},
		S2: {
			code: 'S2',
			name: 'Supply Chain & Capital',
			layerTitle: 'Investors (≥0.1%), Dario Amodei & Dedicated Suppliers',
			layerItems: 'Direct shareholders, SPVs, ≥0.1% indirect investors (entities only, not their rank-and-file staff), Dario Amodei & controlled ventures, plus dedicated training-data or compute suppliers.',
			summary: 'Adds direct/indirect capital ties and dedicated data or compute vendors.'
		},
		S3: {
			code: 'S3',
			name: 'Full Ecosystem (NaCl)',
			layerTitle: 'Direct Customers, Knowing Staff & Knowing Indirect Users',
			layerItems: 'Direct Claude, Claude Code, or API customers/subscribers and their personnel with Knowledge, plus third-party users who knowingly invoke or route an operation to Anthropic.',
			summary: 'Strictest scope matching the original NaCl text.'
		}
	},
	modifiers: {
		PT: { code: 'PT', name: 'Patent Grant & Retaliation', shortName: 'Patents' },
		DP: { code: 'DP', name: 'Anthropic Direct Product Rule', shortName: 'Direct Product Rule' },
		TM: { code: 'TM', name: 'EU TDM Rights Reservation', shortName: 'EU TDM Opt-Out' },
		CO: { code: 'CO', name: '45-Day Cooling-Off Period', shortName: '45d Cooling-Off' }
	},
	viewer: {
		copyId: 'Copy ID',
		copied: 'Copied',
		copyText: 'Copy LICENSE',
		download: 'Download',
		rawText: 'Raw .txt',
		tabDeed: 'Summary',
		tabLegal: 'Legal Text',
		tabApply: 'How to Apply',
		includeGuide: 'Include setup guide',
		englishOnlyNote: 'The binding legal text is standardized in English.',
		deedNote: 'Plain-language summary only — not a substitute for the full legal text.',
		permissionsTitle: 'Allowed (non-Excluded)',
		conditionsTitle: 'Required',
		exclusionsTitle: 'Excluded & Blocked',
		limitationsTitle: 'Notices',
		applyFile: 'LICENSE file',
		applyFileNote: 'This command downloads the pure LICENSE template. Replace [Year] and [Copyright Holder Name or Organization], or use Download above for your personalized file.',
		applyHeader: 'Source file header',
		applyPackageManifests: 'Package manifests (npm / Cargo)',
		applyBadge: 'README badge',
		applyRobots: 'robots.txt snippet',
		copy: 'Copy'
	},
	deedItems: {
		permCommercial: 'Commercial and non-commercial use',
		permModify: 'Modify and create derivative works',
		permDistribute: 'Copy and redistribute in any medium',
		permSublicense: 'Sublicense or combine with closed code (with exclusion flow-down)',
		permPatent: 'Express royalty-free patent license (limited to the Work as distributed)',
		condAttribution: 'Keep copyright notice and full license text',
		condFlowDown: 'Pass through the Excluded Entity ban to all derivatives',
		condShareAlike: 'Release distributed derivatives under this exact NA0 license with source',
		condNetworkCopyleft: 'Offer source code to remote network/API users (non-Excluded)',
		condNoLaundering: 'Do not knowingly transfer, host, operate on behalf of, or submit this Work to an Excluded Entity or Claude / Claude Code (Deemed Transfer, including under Zero Data Retention)',
		exclCore: 'Anthropic, PBC, affiliates, personnel, AI pipelines, & proxies',
		exclCapital: 'Direct shareholders, SPVs, ≥0.1% indirect investors (entities only, rank-and-file staff exempted), Dario Amodei ventures, & dedicated suppliers',
		exclCustomers: 'Direct Claude / Claude Code / API customers & their personnel with Knowledge, plus knowing indirect users',
		exclTdm: 'Formal EU DSM Art. 4(3) TDM rights reservation (to the maximum extent permitted by applicable law)',
		exclDirectProduct: 'Anthropic Direct Product Rule (ADPR): covers immediate outputs & one-hop outputs of qualifying production systems (no infinite supply-chain cascade), public release safe harbor with no general screening duty, anti-evasion, and presumption of denial for special authorization',
		exclCoolingOff: '45-day cooling-off period after disqualifying criteria end',
		limNoWarranty: 'Provided "AS IS" without warranty or liability for copyright holder, authors, contributors, or licensors',
		limAutoTermination: 'Terminates immediately on breach; auto-reinstates prospectively upon self-cure or cure within 45 days of notice (excluding actual knowledge, willful blindness, or intentional evasion)',
		limAutoTerminationWithPatent: 'Terminates immediately on breach; auto-reinstates prospectively upon self-cure or cure within 45 days of notice (excluding actual knowledge, willful blindness, intentional evasion, or patent retaliation)',
		limPatentRetaliation: 'Rights terminate immediately if you file patent litigation against the Work'
	},
	licensePage: {
		editInChooser: 'Change answers',
		personalizeToggle: 'Fill copyright year & holder',
		yearLabel: 'Year',
		holderLabel: 'Copyright holder',
		holderPlaceholder: 'Your Name or Organization',
		relatedTitle: 'Adjust a single clause',
		neighborActions: {
			base_P: 'Permissive (P)',
			base_C: 'Copyleft (C)',
			base_N: 'Network Copyleft (N)',
			scope_S1: 'Core scope (S1)',
			scope_S2: 'Supply & Capital (S2)',
			scope_S3: 'Full Ecosystem (S3)',
			add_PT: '+ Patents (PT)',
			remove_PT: '− Patents (PT)',
			add_DP: '+ Direct Product (DP)',
			remove_DP: '− Direct Product (DP)',
			add_TM: '+ EU TDM Opt-Out (TM)',
			remove_TM: '− EU TDM Opt-Out (TM)',
			add_CO: '+ 45d Cooling-Off (CO)',
			remove_CO: '− 45d Cooling-Off (CO)'
		}
	},
	catalogPage: {
		title: 'License Index',
		subtitle: 'Browse or filter NA0 license identifiers directly.',
		searchPlaceholder: 'Filter by ID (e.g. NA0-P-S1-TM)...',
		filterAll: 'All',
		reset: 'Reset',
		emptyState: 'No matching licenses.'
	},
	comparePage: {
		title: 'NA0 Spec & Comparison',
		subtitle: 'How NA0 identifiers work and how common presets compare with MIT and AGPL.',
		grammarTitle: 'ID Format: NA0-<BASE>-<SCOPE>[-PT][-DP][-TM][-CO]',
		packagingTitle: 'Recommended Identifiers & Package Manifests',
		packagingCols: {
			context: 'Context',
			usage: 'Recommended Declaration'
		},
		packagingRows: [
			{ context: 'NA0 License Identifier', usage: 'NA0-N-S3-PT-DP-CO' },
			{ context: 'Custom SPDX Reference', usage: 'LicenseRef-<FULL-NA0-ID> (e.g. LicenseRef-NA0-N-S3-PT-DP-CO)' },
			{ context: 'Source File Header', usage: 'SPDX-License-Identifier: LicenseRef-NA0-N-S3-PT-DP-CO' },
			{ context: 'npm (package.json)', usage: '"license": "SEE LICENSE IN LICENSE"' },
			{ context: 'Rust (Cargo.toml)', usage: 'license-file = "LICENSE"' }
		],
		grammarCols: {
			segment: 'Part',
			meaning: 'Meaning',
			values: 'Values'
		},
		grammarParts: [
			{ token: 'NA0', meaning: 'Version 0 prefix', values: 'NA0' },
			{
				token: '<BASE>',
				meaning: 'Sharing model',
				values: 'P (Permissive + exclusion flow-down), C (Share-Alike Copyleft), N (Network Copyleft)'
			},
			{
				token: '<SCOPE>',
				meaning: 'Exclusion reach',
				values: 'S1 (Core & crawlers), S2 (S1 + direct equity holders of any amount, dedicated SPVs, indirect investors ≥0.1%, Dario Amodei ventures, & dedicated suppliers; customer status alone does not trigger exclusion), S3 (S2 + direct customers & users, knowing customer personnel, & knowing indirect users)'
			},
			{ token: '-PT', meaning: 'Patent grant & litigation retaliation', values: 'Optional' },
			{ token: '-DP', meaning: 'Anthropic Direct Product Rule (ADPR)', values: 'Optional' },
			{ token: '-TM', meaning: 'EU TDM rights reservation (EU DSM Art. 4(3))', values: 'Optional' },
			{ token: '-CO', meaning: '45-day cooling-off period', values: 'Optional' }
		],
		matrixTitle: 'Preset Comparison',
		matrixFirstCol: 'Clause',
		matrixFootnote:
			'Note: All NA0 presets can add or remove optional modules via the Chooser. All NA0 variants prohibit knowingly submitting the Work to Claude or Claude Code (Deemed Transfer, including under Zero Data Retention), while only S3 excludes Claude users themselves. "Exclusion flows down" means non-Excluded users may redistribute under permissive or closed terms provided the Excluded Entity restrictions remain intact.',
		rows: [
			{ feature: 'Identifier', nacl: 'NA0-N-S3-PT-DP-CO', permissiveTdm: 'NA0-P-S1-TM', permissivePatents: 'NA0-P-S1-PT-TM', mit: 'MIT', agpl: 'AGPL-3.0-only' },
			{ feature: 'OSI Open Source', nacl: 'No', permissiveTdm: 'No', permissivePatents: 'No', mit: 'Yes', agpl: 'Yes' },
			{ feature: 'Permissive reuse', nacl: 'No', permissiveTdm: 'Yes (exclusion flows down)', permissivePatents: 'Yes (exclusion flows down)', mit: 'Yes', agpl: 'No' },
			{ feature: 'Network source offer (modified)', nacl: 'Yes', permissiveTdm: 'No', permissivePatents: 'No', mit: 'No', agpl: 'Yes' },
			{ feature: 'Network source offer (unmodified)', nacl: 'Yes', permissiveTdm: 'No', permissivePatents: 'No', mit: 'No', agpl: 'No' },
			{ feature: 'Patent retaliation', nacl: 'Yes', permissiveTdm: 'No', permissivePatents: 'Yes', mit: 'No', agpl: 'Yes' },
			{ feature: 'Core & crawlers (S1+)', nacl: 'Yes', permissiveTdm: 'Yes', permissivePatents: 'Yes', mit: 'No', agpl: 'No' },
			{ feature: 'Investors & suppliers (S2+)', nacl: 'Yes', permissiveTdm: 'No', permissivePatents: 'No', mit: 'No', agpl: 'No' },
			{ feature: 'Direct customers & knowing staff (S3)', nacl: 'Yes', permissiveTdm: 'No', permissivePatents: 'No', mit: 'No', agpl: 'No' },
			{ feature: 'Direct Product rule (-DP)', nacl: 'Yes', permissiveTdm: 'No', permissivePatents: 'No', mit: 'No', agpl: 'No' },
			{ feature: 'EU TDM reservation (-TM)', nacl: 'No', permissiveTdm: 'Yes', permissivePatents: 'Yes', mit: 'No', agpl: 'No' },
			{ feature: '45d cooling-off (-CO)', nacl: 'Yes', permissiveTdm: 'No', permissivePatents: 'No', mit: 'No', agpl: 'No' }
		],
		legalNoteTitle: 'Disclaimer',
		legalNoteBody:
			'NA0 licenses restrict specific entities and do not qualify as OSI-approved Open Source licenses. This tool does not provide legal advice.'
	},
	footer: {
		disclaimer: 'Not legal advice.',
		indexLink: 'License Index'
	}
};
