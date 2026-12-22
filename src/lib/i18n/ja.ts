import type { Dictionary } from './types';

export const ja: Dictionary = {
	locale: 'ja',
	localeName: '日本語',
	localeShort: '日本語',
	htmlLang: 'ja',
	meta: {
		siteName: 'NA-Licenses',
		tagline: 'Non-Anthropic ライセンス選択ガイド (NA0)',
		description: '4つの簡単な質問に答えるだけで、モジュラー型の Non-Anthropic ライセンス（NA0）を選べます。'
	},
	nav: {
		chooser: '選択ガイド',
		compare: '仕様・比較',
		index: '一覧'
	},
	wizard: {
		title: 'Non-Anthropic ライセンスを選ぶ',
		subtitle: '4つの質問に答えるだけで、目的に合う NA0 ライセンスを生成します。',
		quickStartLabel: '定番テンプレートから始める：',
		stepOf: 'ステップ {current} / {total}',
		back: '戻る',
		next: '次へ',
		finish: '結果を見る',
		startOver: 'やり直す',
		livePreviewTitle: '現在のライセンス',
		livePreviewHint: '回答に合わせて自動更新されます。',
		openLicensePage: '専用ページを開く',
		questions: {
			base: {
				stepLabel: '共有条件',
				question: '派生物にも同じライセンスの適用を求めますか？',
				helper: '除外対象外の利用者が再配布・運用する際の条件を決めます。'
			},
			scope: {
				stepLabel: '除外範囲',
				question: 'Anthropic 関連の除外対象はどこまで広げますか？',
				helper: 'S1・S2 では Claude 利用者本人も他のツールで本著作物を使えますが、本著作物のいかなる部分も Claude や Claude Code に送信・処理させることは禁止されます（ZDR を含み、現実の認識を伴う送信は自動回復対象外です）。S3 では該当する Claude 利用者本人も除外されます。公開インデックスファンドや無関係なクラウド利用者は常に免除されます。'
			},
			legal: {
				stepLabel: '特許・成果物',
				question: '特許保護や直接成果物の制限を追加しますか？',
				helper: 'NaCl や Apache 型に由来する任意条項です。',
				patentsQ: '明示的な特許許諾と訴訟報復条項を入れますか？',
				patentsHelp: '著作権者が配布した著作物の範囲に限定して特許を許諾し（第三者による派生物は対象外）、特許訴訟提起時は全権利を即時終了します。',
				directProductQ: 'Anthropic 直接製品規制ルール（DP）を有効にしますか？',
				directProductHelp: '本著作物から直接生成されたソフトウェア・モデル重み・データセット等の出力を認識の上で除外対象へ提供することを禁じ、該当する生産ツールの次世代出力まで1段階拡張します。コードを含まない出力や間接供給・意図的回避も対象です。',
				directProductMoreLabel: '詳細を表示',
				directProductMoreDetail: '通常のサプライチェーンで無限に連鎖せず、一般公開による普遍的な利用者審査義務も生じません。特別許可申請には原則拒否の推定が適用されます。'
			},
			ai: {
				stepLabel: 'TDM・冷却期間',
				question: 'EU TDM 権利留保やクーリングオフ期間を追加しますか？',
				helper: 'Anthropic のクローラーは基本除外範囲に既に含まれます。ここでは法定 TDM オプトアウトと冷却期間を選択します。',
				tdmQ: 'EU TDM 権利留保（EU DSM 第4(3)条）を追加しますか？',
				tdmHelp: '適用法で認められる最大限の範囲において、EU DSM 第4(3)条および同等の法制度に基づく TDM 権利留保を明示します。',
				coolingOffQ: '45日間のクーリングオフ期間を設けますか？',
				coolingOffHelp: '除外条件が完全に解消された後も、45暦日間は除外対象とみなします。'
			},
			done: {
				stepLabel: '完了',
				heading: 'NA0 ライセンスが完成しました',
				subheading: 'コピー・ダウンロードするか、固定ページを開いて共有できます。',
				optionalMeta: '任意：著作権表示の入力',
				yearLabel: '年',
				holderLabel: '著作権者',
				holderPlaceholder: '氏名または組織名'
			}
		},
		yes: 'はい',
		no: 'いいえ',
		excludedTag: '除外対象',
		notExcludedTag: '対象外'
	},
	presets: {
		nacl: { name: 'NaCl', short: 'NaCl 原版' },
		'permissive-tdm': { name: '寛容＋TDM', short: '寛容＋TDM' },
		'permissive-patents': { name: '寛容＋特許＋TDM', short: '寛容＋特許＋TDM' },
		'copyleft-shield': { name: '供給網防衛', short: 'コピーレフト＋資本' },
		fortress: { name: 'フォートレス', short: '全条項有効' },
		minimal: { name: 'ミニマル', short: '最小構成' }
	},
	bases: {
		P: {
			code: 'P',
			name: 'パーミッシブ＋除外承継',
			answer: 'いいえ — 寛容・商用組み込みを許可する',
			summary: '除外制限を承継する限り、自由にサブライセンス可能です。'
		},
		C: {
			code: 'C',
			name: 'コピーレフト（同一条件継承）',
			answer: 'はい — 配布する派生物には同一ライセンスを必須とする',
			summary: '再配布時に同一ライセンスとソースコード提供を求めます。'
		},
		N: {
			code: 'N',
			name: 'ネットワーク・コピーレフト',
			answer: 'はい — SaaS / API 運用時もソース公開を求める（NaCl / AGPL 型）',
			summary: '同一条件継承に加え、ネットワーク経由の提供も対象とします。'
		}
	},
	scopes: {
		S1: {
			code: 'S1',
			name: '中核組織・AI パイプライン',
			layerTitle: 'Anthropic 本体、関連会社、役職員、AI パイプライン',
			layerItems: 'Anthropic, PBC と承継法人、支配関係にある関連会社、現役役職員、自動クローラー・学習パイプラインおよび代理人。',
			summary: '中核組織と自動化パイプラインに絞った範囲です。'
		},
		S2: {
			code: 'S2',
			name: '資本関係・専用サプライチェーン',
			layerTitle: '投資家（0.1%以上）、Dario Amodei 氏、専用サプライヤー',
			layerItems: '直接株主、SPV、0.1%以上の間接投資家（投資機関の一般従業員は免除）、Dario Amodei 氏と支配法人、専用学習データ・計算資源提供者。',
			summary: '資本関係と専用サプライヤーまで対象を広げます。'
		},
		S3: {
			code: 'S3',
			name: '全エコシステム（NaCl）',
			layerTitle: '直接顧客・認識ある従業員、認識ある間接利用者',
			layerItems: 'Claude・Claude Code・API の直接契約顧客とその関係性を認識する役職員、および当該操作が Anthropic を呼び出し・ルーティングすると認識して第三者ツールを使う利用者。',
			summary: 'NaCl 原文と同一の最も厳格な範囲です。'
		}
	},
	modifiers: {
		PT: { code: 'PT', name: '特許許諾・訴訟報復', shortName: '特許条項' },
		DP: { code: 'DP', name: 'Anthropic 直接製品規制ルール', shortName: '直接製品ルール' },
		TM: { code: 'TM', name: 'EU TDM 権利留保', shortName: 'EU TDM 留保' },
		CO: { code: 'CO', name: '45日間クーリングオフ', shortName: '45日冷却期間' }
	},
	viewer: {
		copyId: 'ID をコピー',
		copied: 'コピー済み',
		copyText: '全文コピー',
		download: 'ダウンロード',
		rawText: 'Raw .txt',
		tabDeed: '要約',
		tabLegal: '正式本文',
		tabApply: '導入方法',
		includeGuide: '導入ガイドを含める',
		englishOnlyNote: '法的拘束力のある正式本文は標準英語です。',
		deedNote: 'この要約は理解を助ける参考解説であり、英語本文に代わるものではありません。',
		permissionsTitle: '許可（除外対象外）',
		conditionsTitle: '必須条件',
		exclusionsTitle: '除外・禁止',
		limitationsTitle: '注記',
		applyFile: 'LICENSE ファイル',
		applyFileNote: 'このコマンドは本文のみの汎用 LICENSE テンプレートを取得します。[Year] と [Copyright Holder Name or Organization] を置き換えるか、上の「ダウンロード」から著作権表示入りのファイルを保存してください。',
		applyHeader: 'ソースヘッダー',
		applyPackageManifests: 'パッケージ設定（npm / Cargo）',
		applyBadge: 'README バッジ',
		applyRobots: 'robots.txt',
		copy: 'コピー'
	},
	deedItems: {
		permCommercial: '商用・非商用での利用',
		permModify: '改変および派生物の作成',
		permDistribute: '任意の媒体での複製・再配布',
		permSublicense: 'サブライセンスや閉鎖的組み込み（除外承継が必須）',
		permPatent: '無償の明示的特許ライセンス（配布された著作物の範囲に限定）',
		condAttribution: '著作権表示とライセンス全文の保持',
		condFlowDown: '全コピーと派生物に除外対象禁止を引き継ぐこと',
		condShareAlike: '配布する派生物に同一 NA0 ライセンスとソース公開を適用',
		condNetworkCopyleft: 'SaaS / API 運用時に除外対象外ユーザーへソースを提供',
		condNoLaundering: '認識の上で除外対象へ本著作物を移転・ホスティング・代理運用せず、Claude / Claude Code や Claude にルーティングする第三者 API へ入力・送信しないこと（みなし移転、ZDR を含む）',
		exclCore: 'Anthropic, PBC、関連会社、役職員、AI パイプライン、代理人',
		exclCapital: '直接株主、SPV、0.1%以上の間接投資家（一般従業員は免除）、Dario Amodei 関連法人、専用サプライヤー',
		exclCustomers: 'Claude / Claude Code / API 直接顧客と認識ある役職員、認識ある間接利用者',
		exclTdm: '適用法で認められる最大限の範囲での EU DSM 第4(3)条 TDM 権利留保',
		exclDirectProduct: 'Anthropic 直接製品規制ルール（ADPR）：第1世代の直接製品と該当生産ツールの次世代出力を対象（無限連鎖を遮断）、一般公開時の普遍審査義務なし、回避禁止および特別許可の原則拒否推定を含む',
		exclCoolingOff: '45日間のクーリングオフ期間',
		limNoWarranty: '無保証（AS IS）：著作権者・著者・貢献者・ライセンサーはいずれも責任を負わない',
		limAutoTermination: '違反時に即時終了。自主是正または通知後45日以内の是正で将来にわたり自動回復（現実の認識・意図的無知・意図的回避を除く）',
		limAutoTerminationWithPatent: '違反時に即時終了。自主是正または通知後45日以内の是正で将来にわたり自動回復（現実の認識・意図的無知・意図的回避・特許報復を除く）',
		limPatentRetaliation: '本著作物への特許訴訟提起により全権利が即時終了'
	},
	licensePage: {
		editInChooser: '回答を変更する',
		personalizeToggle: '著作権年・著作権者を入力',
		yearLabel: '年',
		holderLabel: '著作権者',
		holderPlaceholder: '氏名または組織名',
		relatedTitle: '1条項だけ変更する',
		neighborActions: {
			base_P: 'パーミッシブ (P)',
			base_C: 'コピーレフト (C)',
			base_N: 'ネットワーク (N)',
			scope_S1: '中核範囲 (S1)',
			scope_S2: '資本・供給網 (S2)',
			scope_S3: '全エコシステム (S3)',
			add_PT: '+ 特許 (PT)',
			remove_PT: '− 特許 (PT)',
			add_DP: '+ 直接成果物 (DP)',
			remove_DP: '− 直接成果物 (DP)',
			add_TM: '+ EU TDM 留保 (TM)',
			remove_TM: '− EU TDM 留保 (TM)',
			add_CO: '+ 45日冷却 (CO)',
			remove_CO: '− 45日冷却 (CO)'
		}
	},
	catalogPage: {
		title: 'ライセンス一覧',
		subtitle: 'NA0 識別子から直接ライセンスページを探せます。',
		searchPlaceholder: 'ID で絞り込み（例：NA0-P-S1-TM）...',
		filterAll: 'すべて',
		reset: 'リセット',
		emptyState: '該当するライセンスがありません。'
	},
	comparePage: {
		title: 'NA0 仕様と比較',
		subtitle: 'NA0 識別子のルールと、代表的なテンプレートおよび MIT / AGPL の比較。',
		grammarTitle: 'ID 形式：NA0-<BASE>-<SCOPE>[-PT][-DP][-TM][-CO]',
		packagingTitle: '推奨識別子・パッケージ設定表記',
		packagingCols: {
			context: '用途',
			usage: '推奨表記'
		},
		packagingRows: [
			{ context: 'NA0 ライセンス識別子', usage: 'NA0-N-S3-PT-DP-CO' },
			{ context: 'カスタム SPDX 参照', usage: 'LicenseRef-<完全な NA0 ID>（例：LicenseRef-NA0-N-S3-PT-DP-CO）' },
			{ context: 'ソースファイルヘッダー', usage: 'SPDX-License-Identifier: LicenseRef-NA0-N-S3-PT-DP-CO' },
			{ context: 'npm（package.json）', usage: '"license": "SEE LICENSE IN LICENSE"' },
			{ context: 'Rust（Cargo.toml）', usage: 'license-file = "LICENSE"' }
		],
		grammarCols: {
			segment: '項目',
			meaning: '意味',
			values: '値の説明'
		},
		grammarParts: [
			{ token: 'NA0', meaning: 'バージョン 0 接頭辞', values: 'NA0' },
			{
				token: '<BASE>',
				meaning: '共有方式',
				values: 'P（寛容＋除外承継）、C（コピーレフト）、N（ネットワーク・コピーレフト）'
			},
			{
				token: '<SCOPE>',
				meaning: '除外範囲',
				values: 'S1（中核とクローラー）、S2（直接株主、特定 SPV、0.1%以上の間接投資家、指定個人、専用供給元まで、顧客は含まず）、S3（直接顧客・利用者、認識ある顧客役職員、認識ある間接利用者まで）'
			},
			{ token: '-PT', meaning: '特許許諾・訴訟報復', values: '任意' },
			{ token: '-DP', meaning: 'Anthropic 直接製品規制ルール（ADPR）', values: '任意' },
			{ token: '-TM', meaning: 'EU TDM 権利留保（EU DSM 第4(3)条）', values: '任意' },
			{ token: '-CO', meaning: '45日間クーリングオフ', values: '任意' }
		],
		matrixTitle: '主要テンプレート比較',
		matrixFirstCol: '条項',
		matrixFootnote:
			'注：いずれの NA0 テンプレートも選択ガイドで任意モジュールを増減できます。すべての NA0 バリアントで本著作物を Claude / Claude Code に送信する行為（みなし移転、ZDR を含む）が禁止され、S3 のみが Claude 利用者本人を除外します。「除外条項を承継」とは別条件での再配布時も除外対象禁止を引き継ぐ必要があることを意味します。',
		rows: [
			{ feature: '識別子', nacl: 'NA0-N-S3-PT-DP-CO', permissiveTdm: 'NA0-P-S1-TM', permissivePatents: 'NA0-P-S1-PT-TM', mit: 'MIT', agpl: 'AGPL-3.0-only' },
			{ feature: 'OSI オープンソース', nacl: 'いいえ', permissiveTdm: 'いいえ', permissivePatents: 'いいえ', mit: 'はい', agpl: 'はい' },
			{ feature: '閉鎖的組み込み許可', nacl: '不可', permissiveTdm: '可（除外条項を承継）', permissivePatents: '可（除外条項を承継）', mit: '可', agpl: '不可' },
			{ feature: '改変後のリモート提供時のソース開示', nacl: 'あり', permissiveTdm: 'なし', permissivePatents: 'なし', mit: 'なし', agpl: 'あり' },
			{ feature: '無改変の運用でもネットワーク開示義務', nacl: 'あり', permissiveTdm: 'なし', permissivePatents: 'なし', mit: 'なし', agpl: 'なし' },
			{ feature: '特許訴訟報復', nacl: 'あり', permissiveTdm: 'なし', permissivePatents: 'あり', mit: 'なし', agpl: 'あり' },
			{ feature: '中核・クローラー除外（S1 基本）', nacl: 'あり', permissiveTdm: 'あり', permissivePatents: 'あり', mit: 'なし', agpl: 'なし' },
			{ feature: '投資家・専用供給元除外（S2+）', nacl: 'あり', permissiveTdm: 'なし', permissivePatents: 'なし', mit: 'なし', agpl: 'なし' },
			{ feature: '直接顧客・認識ある従業員除外（S3）', nacl: 'あり', permissiveTdm: 'なし', permissivePatents: 'なし', mit: 'なし', agpl: 'なし' },
			{ feature: '直接成果物ルール（-DP）', nacl: 'あり', permissiveTdm: 'なし', permissivePatents: 'なし', mit: 'なし', agpl: 'なし' },
			{ feature: 'EU TDM 権利留保（-TM）', nacl: 'なし', permissiveTdm: 'あり', permissivePatents: 'あり', mit: 'なし', agpl: 'なし' },
			{ feature: '45日冷却期間（-CO）', nacl: 'あり', permissiveTdm: 'なし', permissivePatents: 'なし', mit: 'なし', agpl: 'なし' }
		],
		legalNoteTitle: '免責事項',
		legalNoteBody:
			'NA0 ライセンスは特定事業者を除外するため、OSI 承認オープンソースには該当しません。本ツールは法的助言ではありません。'
	},
	footer: {
		disclaimer: '本ツールは法的助言ではありません。',
		indexLink: 'ライセンス一覧'
	}
};
