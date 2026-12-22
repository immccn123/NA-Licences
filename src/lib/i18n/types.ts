import type { ClauseModifier, ExclusionScope, LicenseBase, Locale } from '$lib/license';

export interface Dictionary {
	locale: Locale;
	localeName: string;
	localeShort: string;
	htmlLang: string;
	meta: {
		siteName: string;
		tagline: string;
		description: string;
	};
	nav: {
		chooser: string;
		compare: string;
		index: string;
	};
	wizard: {
		title: string;
		subtitle: string;
		quickStartLabel: string;
		stepOf: string;
		back: string;
		next: string;
		finish: string;
		startOver: string;
		livePreviewTitle: string;
		livePreviewHint: string;
		openLicensePage: string;
		questions: {
			base: {
				stepLabel: string;
				question: string;
				helper: string;
			};
			scope: {
				stepLabel: string;
				question: string;
				helper: string;
			};
			legal: {
				stepLabel: string;
				question: string;
				helper: string;
				patentsQ: string;
				patentsHelp: string;
				directProductQ: string;
				directProductHelp: string;
				directProductMoreLabel: string;
				directProductMoreDetail: string;
			};
			ai: {
				stepLabel: string;
				question: string;
				helper: string;
				tdmQ: string;
				tdmHelp: string;
				coolingOffQ: string;
				coolingOffHelp: string;
			};
			done: {
				stepLabel: string;
				heading: string;
				subheading: string;
				optionalMeta: string;
				yearLabel: string;
				holderLabel: string;
				holderPlaceholder: string;
			};
		};
		yes: string;
		no: string;
		excludedTag: string;
		notExcludedTag: string;
	};
	presets: Record<
		string,
		{
			name: string;
			short: string;
		}
	>;
	bases: Record<
		LicenseBase,
		{
			code: LicenseBase;
			name: string;
			answer: string;
			summary: string;
		}
	>;
	scopes: Record<
		ExclusionScope,
		{
			code: ExclusionScope;
			name: string;
			layerTitle: string;
			layerItems: string;
			summary: string;
		}
	>;
	modifiers: Record<
		ClauseModifier,
		{
			code: ClauseModifier;
			name: string;
			shortName: string;
		}
	>;
	viewer: {
		copyId: string;
		copied: string;
		copyText: string;
		download: string;
		rawText: string;
		tabDeed: string;
		tabLegal: string;
		tabApply: string;
		includeGuide: string;
		englishOnlyNote: string;
		deedNote: string;
		permissionsTitle: string;
		conditionsTitle: string;
		exclusionsTitle: string;
		limitationsTitle: string;
		applyFile: string;
		applyFileNote: string;
		applyHeader: string;
		applyPackageManifests: string;
		applyBadge: string;
		applyRobots: string;
		copy: string;
	};
	deedItems: {
		permCommercial: string;
		permModify: string;
		permDistribute: string;
		permSublicense: string;
		permPatent: string;
		condAttribution: string;
		condFlowDown: string;
		condShareAlike: string;
		condNetworkCopyleft: string;
		condNoLaundering: string;
		exclCore: string;
		exclCapital: string;
		exclCustomers: string;
		exclTdm: string;
		exclDirectProduct: string;
		exclCoolingOff: string;
		limNoWarranty: string;
		limAutoTermination: string;
		limAutoTerminationWithPatent: string;
		limPatentRetaliation: string;
	};
	licensePage: {
		editInChooser: string;
		personalizeToggle: string;
		yearLabel: string;
		holderLabel: string;
		holderPlaceholder: string;
		relatedTitle: string;
		neighborActions: Record<string, string>;
	};
	catalogPage: {
		title: string;
		subtitle: string;
		searchPlaceholder: string;
		filterAll: string;
		reset: string;
		emptyState: string;
	};
	comparePage: {
		title: string;
		subtitle: string;
		grammarTitle: string;
		packagingTitle: string;
		packagingCols: {
			context: string;
			usage: string;
		};
		packagingRows: {
			context: string;
			usage: string;
		}[];
		grammarCols: {
			segment: string;
			meaning: string;
			values: string;
		};
		grammarParts: {
			token: string;
			meaning: string;
			values: string;
		}[];
		matrixTitle: string;
		matrixFirstCol: string;
		matrixFootnote: string;
		rows: {
			feature: string;
			nacl: string;
			permissiveTdm: string;
			permissivePatents: string;
			mit: string;
			agpl: string;
		}[];
		legalNoteTitle: string;
		legalNoteBody: string;
	};
	footer: {
		disclaimer: string;
		indexLink: string;
	};
}
