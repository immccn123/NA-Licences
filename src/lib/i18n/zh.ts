import type { Dictionary } from './types';

export const zh: Dictionary = {
	locale: 'zh',
	localeName: '简体中文',
	localeShort: '中文',
	htmlLang: 'zh-CN',
	meta: {
		siteName: 'NA-Licenses',
		tagline: 'Non-Anthropic 许可证向导 (NA0)',
		description: '通过几个简单问题，快速选择并生成模块化的 Non-Anthropic 许可证（NA0）。'
	},
	nav: {
		chooser: '选择向导',
		compare: '对比说明',
		index: '索引'
	},
	wizard: {
		title: '选择你的 Non-Anthropic 许可证',
		subtitle: '回答 4 个简短问题，自动匹配最合适的 NA0 许可证条款。',
		quickStartLabel: '或直接套用常见模板：',
		stepOf: '第 {current} / {total} 步',
		back: '上一步',
		next: '下一步',
		finish: '查看许可证',
		startOver: '重新选择',
		livePreviewTitle: '当前匹配结果',
		livePreviewHint: '随你的回答实时更新。',
		openLicensePage: '打开独立许可证页面',
		questions: {
			base: {
				stepLabel: '分发方式',
				question: '你希望衍生作品必须沿用同一许可证吗？',
				helper: '决定非排除主体在修改、分发或部署服务时的开源义务。'
			},
			scope: {
				stepLabel: '排除范围',
				question: '针对 Anthropic 的排除范围要覆盖多广？',
				helper: '在 S1 / S2 下，Claude 用户仍可用其他工具使用本作品，但一律禁止明知而将本作品的任何部分提交给 Claude 或 Claude Code 处理（即使开启零数据留存 ZDR；实际明知违规提交将丧失自动恢复资格）；S3 则进一步排除符合条件的 Claude 用户本人。公开指数基金与无关通用云客户始终享受豁免。'
			},
			legal: {
				stepLabel: '专利与产物',
				question: '需要附加专利反制或直接产物限制吗？',
				helper: '参考 NaCl 与 Apache 风格的增强条款，按需开启。',
				patentsQ: '是否加入显式专利许可与诉讼反制条款？',
				patentsHelp: '就版权持有人分发的本作品授予专利许可（不覆盖第三方后续衍生发明）；若发起专利诉讼，所有授权立即永久终止。',
				directProductQ: '是否启用 Anthropic 直接产品管制规则（DP）？',
				directProductHelp: '禁止明知而向排除主体提供使用本作品直接产生的软件、模型权重、数据集及其他输出，并扩展至特定生产工具产生的下一代产品。涵盖间接供应、特定最终用途及故意规避行为，即使有关产物不包含本作品的代码。',
				directProductMoreLabel: '展开详细说明',
				directProductMoreDetail: '该规则不因普通供应链关系而无限传递，公开发布或开放非定向公开服务亦不产生普遍审查访问者的义务。特别许可申请适用推定拒绝原则。'
			},
			ai: {
				stepLabel: 'TDM 与冷静期',
				question: '需要附加欧盟 TDM 权利保留或冷静期条款吗？',
				helper: 'Anthropic 爬虫已包含在基础排除范围内；以下用于补充法定 TDM 权利保留与退出缓冲期。',
				tdmQ: '是否加入欧盟 TDM 权利保留条款（EU DSM 第 4(3) 条）？',
				tdmHelp: '在适用法律允许的最大范围内明示保留欧盟 DSM 第 4(3) 条及全球等效法规下的文本与数据挖掘（TDM）权利。',
				coolingOffQ: '是否要求 45 天冷静期？',
				coolingOffHelp: '曾属排除主体的对象在关系完全解除后，须再满 45 天才可获得许可。'
			},
			done: {
				stepLabel: '完成',
				heading: '已为你生成 NA0 许可证',
				subheading: '可直接复制、下载 LICENSE 文件，或打开永久链接页面。',
				optionalMeta: '可选：填入版权信息',
				yearLabel: '年份',
				holderLabel: '版权持有人',
				holderPlaceholder: '姓名或组织名称'
			}
		},
		yes: '是',
		no: '否',
		excludedTag: '已排除',
		notExcludedTag: '不排除'
	},
	presets: {
		nacl: { name: 'NaCl', short: 'NaCl 原版' },
		'permissive-tdm': { name: '宽松 + TDM', short: '宽松 + TDM' },
		'permissive-patents': { name: '宽松 + 专利 + TDM', short: '宽松 + 专利 + TDM' },
		'copyleft-shield': { name: '供应链盾', short: 'Copyleft + 供应链' },
		fortress: { name: '终极堡垒', short: '全条款开启' },
		minimal: { name: '极简版', short: '最轻量' }
	},
	bases: {
		P: {
			code: 'P',
			name: '宽松授权 + 排除穿透',
			answer: '不需要 — 允许宽松或闭源复用',
			summary: '非排除主体可自由再许可，但必须保留 Non-Anthropic 排除限制。'
		},
		C: {
			code: 'C',
			name: 'Copyleft（相同方式共享）',
			answer: '需要 — 对外分发的衍生品必须使用同一许可证',
			summary: '分发衍生作品时须保持相同许可证并提供对应源码。'
		},
		N: {
			code: 'N',
			name: '网络传染 Copyleft',
			answer: '需要 — 且远程 SaaS / API 服务也须公开源码（NaCl / AGPL 风格）',
			summary: '完整相同方式共享，并覆盖网络远程交互部署。'
		}
	},
	scopes: {
		S1: {
			code: 'S1',
			name: '核心实体与 AI 管线',
			layerTitle: 'Anthropic 核心实体、关联方、在职员工与 AI 管线',
			layerItems: 'Anthropic, PBC 及重组继受方、母子关联公司、现任创始人/董事/员工、自动化爬虫与训练管线及代理人。',
			summary: '精准范围，仅覆盖核心公司主体与自动化管线。'
		},
		S2: {
			code: 'S2',
			name: '资本纽带与专属供应链',
			layerTitle: '投资者（≥0.1%）、Dario Amodei 及专属供应商',
			layerItems: '直接股东、SPV、间接持股 ≥0.1% 的机构投资者（仅限投资主体本身，不连坐其普通员工）、Dario Amodei 及其控制实体，以及专属训练数据与算力供应商。',
			summary: '延伸至直接/间接股东与专属供应链合作伙伴。'
		},
		S3: {
			code: 'S3',
			name: '全生态严格排除（NaCl）',
			layerTitle: '直接客户、知情员工及明知的间接用户',
			layerItems: '直接签约或使用 Claude、Claude Code、API 的企业/个人及其知情的现任员工，以及明知具体操作调用或路由至 Anthropic 的第三方工具用户。',
			summary: '最严格范围，与 NaCl 原文完全一致。'
		}
	},
	modifiers: {
		PT: { code: 'PT', name: '专利许可与诉讼反制', shortName: '专利条款' },
		DP: { code: 'DP', name: 'Anthropic 直接产品管制规则', shortName: '直接产品规则' },
		TM: { code: 'TM', name: '欧盟 TDM 权利保留', shortName: 'TDM 权利保留' },
		CO: { code: 'CO', name: '45 天冷静期', shortName: '45 天冷静期' }
	},
	viewer: {
		copyId: '复制 ID',
		copied: '已复制',
		copyText: '复制全文',
		download: '下载 LICENSE',
		rawText: '纯文本 .txt',
		tabDeed: '要点解读',
		tabLegal: '正式文本',
		tabApply: '接入指南',
		includeGuide: '附带接入说明',
		englishOnlyNote: '具有约束力的正式 LICENSE 文本统一采用标准英文。',
		deedNote: '以下为中文要点解读，仅作辅助理解，不替代正式英文文本。',
		permissionsTitle: '允许（非排除主体）',
		conditionsTitle: '必须遵守',
		exclusionsTitle: '排除与禁止',
		limitationsTitle: '重要提示',
		applyFile: 'LICENSE 文件',
		applyFileNote: '此命令下载纯正文的通用 LICENSE 模板。请替换 [Year] 和 [Copyright Holder Name or Organization]，或点击上方「下载 LICENSE」直接获取已填入版权信息的文件。',
		applyHeader: '源码文件头声明',
		applyPackageManifests: '包清单配置（npm / Cargo）',
		applyBadge: 'README 徽章',
		applyRobots: 'robots.txt 片段',
		copy: '复制'
	},
	deedItems: {
		permCommercial: '允许商用与非商用',
		permModify: '允许修改并创作衍生作品',
		permDistribute: '允许以任意媒介复制与分发',
		permSublicense: '允许再许可或闭源整合（须保留排除穿透）',
		permPatent: '授予免版税显式专利许可（仅限版权持有人分发的本作品范围）',
		condAttribution: '保留原始版权声明与完整许可证文本',
		condFlowDown: '所有副本与衍生品必须完整承继排除主体禁令',
		condShareAlike: '分发的衍生品必须沿用同一 NA0 许可证并提供源码',
		condNetworkCopyleft: '远程网络服务 / API 部署须向非排除用户提供源码',
		condNoLaundering: '不得明知而向排除主体转让、托管、代运行本作品，或将源码/内容提交给 Claude、Claude Code 及路由至 Claude 的第三方接口（视同转移，即使开启 ZDR 零数据留存）',
		exclCore: 'Anthropic, PBC、关联方、在职人员、AI 管线及代理',
		exclCapital: '直接股东、SPV、≥0.1% 间接投资者（豁免投资机构普通员工）、Dario Amodei 控制实体及专属供应商',
		exclCustomers: 'Claude / Claude Code / API 直接客户及其知情员工，以及明知的间接用户',
		exclTdm: '在适用法律允许的最大范围内明示欧盟 DSM 第 4(3) 条 TDM 权利保留',
		exclDirectProduct: 'Anthropic 直接产品管制规则（ADPR）：覆盖第一代直接产品及生产工具的下一代产出（阻断无限递归），公开发布不设普遍审查义务，包含反规避与特别授权推定拒绝原则',
		exclCoolingOff: '45 天冷静期（排除条件完全解除后须连续等待 45 天）',
		limNoWarranty: '按“现状”提供，版权持有人、作者、贡献者与许可方均不承担担保或赔偿责任',
		limAutoTermination: '违约即刻终止；自行补正或收到通知 45 日内补正可向未来自动恢复（实际明知、故意视而不见与故意规避除外）',
		limAutoTerminationWithPatent: '违约即刻终止；自行补正或收到通知 45 日内补正可向未来自动恢复（实际明知、故意视而不见、故意规避与专利反制除外）',
		limPatentRetaliation: '若对本作品发起专利诉讼，全部许可立即终止'
	},
	licensePage: {
		editInChooser: '重新修改选项',
		personalizeToggle: '填写版权年份与持有人',
		yearLabel: '年份',
		holderLabel: '版权持有人',
		holderPlaceholder: '姓名或组织名称',
		relatedTitle: '微调单个条款',
		neighborActions: {
			base_P: '改为宽松授权 (P)',
			base_C: '改为 Copyleft (C)',
			base_N: '改为网络 Copyleft (N)',
			scope_S1: '核心范围 (S1)',
			scope_S2: '资本与供应链 (S2)',
			scope_S3: '全生态 (S3)',
			add_PT: '+ 专利条款 (PT)',
			remove_PT: '− 专利条款 (PT)',
			add_DP: '+ 直接产物 (DP)',
			remove_DP: '− 直接产物 (DP)',
			add_TM: '+ 欧盟 TDM 保留 (TM)',
			remove_TM: '− 欧盟 TDM 保留 (TM)',
			add_CO: '+ 45 天冷静期 (CO)',
			remove_CO: '− 45 天冷静期 (CO)'
		}
	},
	catalogPage: {
		title: '许可证索引',
		subtitle: '按 NA0 标识符直接检索或筛选许可证页面。',
		searchPlaceholder: '搜索 ID（如 NA0-P-S1-TM）...',
		filterAll: '全部',
		reset: '重置',
		emptyState: '没有匹配的许可证。'
	},
	comparePage: {
		title: 'NA0 规范与对比',
		subtitle: 'NA0 标识符命名规则，以及常用模板与 MIT、AGPL 的核心区别。',
		grammarTitle: 'ID 格式：NA0-<BASE>-<SCOPE>[-PT][-DP][-TM][-CO]',
		packagingTitle: '标识符与包清单声明方式',
		packagingCols: {
			context: '使用场景',
			usage: '推荐写法'
		},
		packagingRows: [
			{ context: 'NA0 许可证标识符', usage: 'NA0-N-S3-PT-DP-CO' },
			{ context: '自定义 SPDX 引用', usage: 'LicenseRef-<完整 NA0 标识符>（例如 LicenseRef-NA0-N-S3-PT-DP-CO）' },
			{ context: '源文件头部', usage: 'SPDX-License-Identifier: LicenseRef-NA0-N-S3-PT-DP-CO' },
			{ context: 'npm（package.json）', usage: '"license": "SEE LICENSE IN LICENSE"' },
			{ context: 'Rust（Cargo.toml）', usage: 'license-file = "LICENSE"' }
		],
		grammarCols: {
			segment: '字段',
			meaning: '含义',
			values: '取值说明'
		},
		grammarParts: [
			{ token: 'NA0', meaning: '版本 0 前缀', values: 'NA0' },
			{
				token: '<BASE>',
				meaning: '分发模式',
				values: 'P（宽松复用 + 排除条款穿透），C（强传染 Copyleft），N（网络传染 Copyleft）'
			},
			{
				token: '<SCOPE>',
				meaning: '排除范围',
				values: 'S1（核心与爬虫），S2（含直接投资者、特定投资载体、间接权益 ≥0.1% 的投资者、指定个人及专属供应商，不连坐客户），S3（含直接客户与用户、知情的客户人员及明知的间接用户）'
			},
			{ token: '-PT', meaning: '专利许可与诉讼反制', values: '可选' },
			{ token: '-DP', meaning: 'Anthropic 直接产品管制规则（ADPR）', values: '可选' },
			{ token: '-TM', meaning: '欧盟 TDM 权利保留（EU DSM 第 4(3) 条）', values: '可选' },
			{ token: '-CO', meaning: '45 天冷静期', values: '可选' }
		],
		matrixTitle: '常见模板对比',
		matrixFirstCol: '条款维度',
		matrixFootnote:
			'注：所有 NA0 模板均可通过选择向导自由增减附加模块。全部 NA0 变体均禁止明知而将本作品提交给 Claude 或 Claude Code 处理（视同转移，含零数据留存 ZDR），而只有 S3 会排除 Claude 用户本人。「排除条款穿透」指允许非排除主体按宽松或闭源协议再分发，但必须完整保留对排除主体的禁令。',
		rows: [
			{ feature: '标识符', nacl: 'NA0-N-S3-PT-DP-CO', permissiveTdm: 'NA0-P-S1-TM', permissivePatents: 'NA0-P-S1-PT-TM', mit: 'MIT', agpl: 'AGPL-3.0-only' },
			{ feature: 'OSI 开源认证', nacl: '否', permissiveTdm: '否', permissivePatents: '否', mit: '是', agpl: '是' },
			{ feature: '允许闭源复用', nacl: '否', permissiveTdm: '是（排除条款穿透）', permissivePatents: '是（排除条款穿透）', mit: '是', agpl: '否' },
			{ feature: '修改后远程服务须提供源码', nacl: '是', permissiveTdm: '否', permissivePatents: '否', mit: '否', agpl: '是' },
			{ feature: '原样部署也触发网络供源义务', nacl: '是', permissiveTdm: '否', permissivePatents: '否', mit: '否', agpl: '否' },
			{ feature: '专利诉讼反制', nacl: '是', permissiveTdm: '否', permissivePatents: '是', mit: '否', agpl: '是' },
			{ feature: '排除核心与爬虫（S1 基础）', nacl: '是', permissiveTdm: '是', permissivePatents: '是', mit: '否', agpl: '否' },
			{ feature: '排除投资者与供应商（S2+）', nacl: '是', permissiveTdm: '否', permissivePatents: '否', mit: '否', agpl: '否' },
			{ feature: '排除直接客户与知情员工（S3）', nacl: '是', permissiveTdm: '否', permissivePatents: '否', mit: '否', agpl: '否' },
			{ feature: '直接产物规则（-DP）', nacl: '是', permissiveTdm: '否', permissivePatents: '否', mit: '否', agpl: '否' },
			{ feature: '欧盟 TDM 权利保留（-TM）', nacl: '否', permissiveTdm: '是', permissivePatents: '是', mit: '否', agpl: '否' },
			{ feature: '45 天冷静期（-CO）', nacl: '是', permissiveTdm: '否', permissivePatents: '否', mit: '否', agpl: '否' }
		],
		legalNoteTitle: '免责声明',
		legalNoteBody:
			'NA0 许可证针对特定主体设限，不属于 OSI 认证的开源许可证。本工具仅供参考，不构成法律意见。'
	},
	footer: {
		disclaimer: '本工具不构成法律意见。',
		indexLink: '许可证索引'
	}
};
