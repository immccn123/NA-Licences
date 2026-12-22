<script lang="ts">
	import LicenseViewer from '$lib/components/LicenseViewer.svelte';
	import {
		DEFAULT_CONFIG,
		EXCLUSION_SCOPES,
		LICENSE_BASES,
		LICENSE_PRESETS,
		formatLicenseId,
		generateLicense,
		parseLicenseId,
		type ExclusionScope,
		type LicenseConfig
	} from '$lib/license';
	import { ArrowLeft, ArrowRight, Check, Copy, ExternalLink, RotateCcw } from '@lucide/svelte';
	import { onMount } from 'svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	let step = $state<number>(0); // 0..3 = questions, 4 = result
	let config = $state<LicenseConfig>({ ...DEFAULT_CONFIG });
	let hoveredScopeIndex = $state<number | null>(null);
	let showDpDetail = $state(false);
	let year = $state('2026');
	let holder = $state('');
	let copiedId = $state(false);

	const quickPresets = LICENSE_PRESETS.slice(0, 3);
	const scopeOrder: Record<ExclusionScope, number> = { S1: 0, S2: 1, S3: 2 };

	onMount(() => {
		const params = new URLSearchParams(window.location.search);
		const requestedId = params.get('id');
		if (requestedId) {
			const parsed = parseLicenseId(requestedId);
			if (parsed) {
				config = { ...parsed };
			}
		}
	});

	let currentId = $derived(formatLicenseId(config));
	let generated = $derived(generateLicense(config, { year, holder }));
	let selectedScopeIndex = $derived(scopeOrder[config.scope]);

	let stepLabels = $derived([
		data.dict.wizard.questions.base.stepLabel,
		data.dict.wizard.questions.scope.stepLabel,
		data.dict.wizard.questions.legal.stepLabel,
		data.dict.wizard.questions.ai.stepLabel,
		data.dict.wizard.questions.done.stepLabel
	]);

	function applyQuickPreset(presetConfig: LicenseConfig) {
		config = { ...presetConfig };
		step = 4;
	}

	function resetWizard() {
		config = { ...DEFAULT_CONFIG };
		step = 0;
	}

	async function copyCurrentId() {
		try {
			await navigator.clipboard.writeText(currentId);
			copiedId = true;
			setTimeout(() => (copiedId = false), 1600);
		} catch {}
	}
</script>

<svelte:head>
	<title>{data.dict.meta.siteName} — {data.dict.meta.tagline}</title>
	<meta name="description" content={data.dict.meta.description} />
</svelte:head>

<div class="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
	<!-- Calm Editorial Header (No Card) -->
	<header class="mx-auto mb-8 max-w-2xl space-y-3">
		<h1 class="font-serif-editorial text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
			{data.dict.wizard.title}
		</h1>
		<p class="text-sm text-[var(--text-secondary)] sm:text-base">
			{data.dict.wizard.subtitle}
		</p>

		<!-- Subtle Quick Presets -->
		<div class="flex flex-wrap items-center gap-2 pt-1 text-xs text-[var(--text-muted)]">
			<span>{data.dict.wizard.quickStartLabel}</span>
			{#each quickPresets as preset}
				<button
					type="button"
					onclick={() => applyQuickPreset(preset.config)}
					class="border border-[var(--border-subtle)] px-2.5 py-1 font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
				>
					{data.dict.presets[preset.slug].short}
				</button>
			{/each}
		</div>
	</header>

	<!-- Step Indicator -->
	<nav
		class="mx-auto mb-10 flex max-w-2xl items-center gap-1 overflow-x-auto border-y border-[var(--border-subtle)] py-2.5"
		aria-label="Progress"
	>
		{#each stepLabels as label, i}
			<button
				type="button"
				onclick={() => (step = i)}
				class="inline-flex shrink-0 items-center gap-1.5 px-2.5 py-1 text-xs font-medium transition-colors {step === i
					? 'bg-[var(--text-primary)] text-[var(--bg-canvas)]'
					: i < step
						? 'text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
						: 'text-[var(--text-muted)] hover:bg-[var(--bg-subtle)]/60 hover:text-[var(--text-secondary)]'}"
			>
				<span
					class="font-mono-code inline-flex h-4 w-4 items-center justify-center text-[10px] font-bold {step === i
						? 'bg-[var(--accent)] text-white'
						: i < step
							? 'text-[var(--emerald-accent)]'
							: 'text-[var(--text-muted)]'}"
				>
					{#if i < step}
						<Check class="h-3 w-3" />
					{:else}
						{i + 1}
					{/if}
				</span>
				<span>{label}</span>
			</button>
		{/each}
	</nav>

	<!-- Step 0..3: Flat Editorial Question Flow (No Card) -->
	{#if step < 4}
		<section class="mx-auto max-w-2xl">
			<div class="mb-7 space-y-2">
				<p class="font-mono-code text-xs font-medium text-[var(--accent)]">
					{data.dict.wizard.stepOf
						.replace('{current}', String(step + 1))
						.replace('{total}', '4')}
				</p>

				{#if step === 0}
					<h2 class="font-serif-editorial text-2xl font-bold text-[var(--text-primary)]">
						{data.dict.wizard.questions.base.question}
					</h2>
					<p class="text-sm leading-relaxed text-[var(--text-secondary)]">
						{data.dict.wizard.questions.base.helper}
					</p>
				{:else if step === 1}
					<h2 class="font-serif-editorial text-2xl font-bold text-[var(--text-primary)]">
						{data.dict.wizard.questions.scope.question}
					</h2>
					<p class="text-sm leading-relaxed text-[var(--text-secondary)]">
						{data.dict.wizard.questions.scope.helper}
					</p>
				{:else if step === 2}
					<h2 class="font-serif-editorial text-2xl font-bold text-[var(--text-primary)]">
						{data.dict.wizard.questions.legal.question}
					</h2>
					<p class="text-sm leading-relaxed text-[var(--text-secondary)]">
						{data.dict.wizard.questions.legal.helper}
					</p>
				{:else}
					<h2 class="font-serif-editorial text-2xl font-bold text-[var(--text-primary)]">
						{data.dict.wizard.questions.ai.question}
					</h2>
					<p class="text-sm leading-relaxed text-[var(--text-secondary)]">
						{data.dict.wizard.questions.ai.helper}
					</p>
				{/if}
			</div>

			<!-- Question Choices -->
			{#if step === 0}
				<div class="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]" role="radiogroup">
					{#each LICENSE_BASES as code}
						<button
							type="button"
							role="radio"
							aria-checked={config.base === code}
							onclick={() => (config.base = code)}
							class="flex w-full items-start border-l-4 px-4 py-4 text-left transition-colors {config.base === code
								? 'border-l-[var(--accent)] bg-[var(--accent-soft)]/50'
								: 'border-l-transparent hover:bg-[var(--bg-subtle)]/60'}"
						>
							<div class="space-y-1">
								<div class="text-sm font-semibold text-[var(--text-primary)]">
									{data.dict.bases[code].answer}
								</div>
								<p class="text-xs leading-relaxed text-[var(--text-secondary)]">
									{data.dict.bases[code].summary}
								</p>
							</div>
						</button>
					{/each}
				</div>
			{:else if step === 1}
				<!-- Prefix-Range Cumulative List: Selection is strictly 1, 1~2, or 1~3 -->
				<div
					class="border-y border-[var(--border-subtle)]"
					role="radiogroup"
					tabindex="-1"
					onmouseleave={() => (hoveredScopeIndex = null)}
				>
					{#each EXCLUSION_SCOPES as code, idx}
						<button
							type="button"
							role="radio"
							aria-checked={config.scope === code}
							onclick={() => (config.scope = code)}
							onmouseenter={() => (hoveredScopeIndex = idx)}
							onfocus={() => (hoveredScopeIndex = idx)}
							onblur={() => (hoveredScopeIndex = null)}
							class="relative flex w-full items-start gap-4 py-4 pr-4 pl-5 text-left transition-colors {idx > 0
								? 'border-t border-t-[var(--border-subtle)]/70'
								: ''} {idx <= selectedScopeIndex
								? 'bg-[var(--accent-soft)]/55'
								: hoveredScopeIndex !== null && idx <= hoveredScopeIndex
									? 'bg-[var(--accent-soft)]/20'
									: 'bg-transparent opacity-65 hover:opacity-100'}"
						>
							<span
								aria-hidden="true"
								class="absolute inset-y-0 left-0 w-1 transition-colors {idx <= selectedScopeIndex
									? 'bg-[var(--accent)]'
									: hoveredScopeIndex !== null && idx <= hoveredScopeIndex
										? 'bg-[var(--accent)]/45'
										: 'bg-[var(--border-subtle)]'}"
							></span>
							<span
								class="font-mono-code mt-0.5 text-xs font-bold {idx <= selectedScopeIndex
									? 'text-[var(--accent)]'
									: 'text-[var(--text-muted)]'}"
							>
								0{idx + 1}
							</span>
							<div class="space-y-1">
								<div class="text-sm font-semibold text-[var(--text-primary)]">
									{data.dict.scopes[code].layerTitle}
								</div>
								<p class="text-xs leading-relaxed text-[var(--text-secondary)]">
									{data.dict.scopes[code].layerItems}
								</p>
							</div>
						</button>
					{/each}
				</div>
			{:else if step === 2}
				<div class="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
					<!-- Patents Yes/No -->
					<div class="space-y-3 py-5">
						<div class="space-y-1">
							<p class="text-sm font-semibold text-[var(--text-primary)]">
								{data.dict.wizard.questions.legal.patentsQ}
							</p>
							<p class="text-xs leading-relaxed text-[var(--text-secondary)]">
								{data.dict.wizard.questions.legal.patentsHelp}
							</p>
						</div>
						<div class="grid max-w-xs grid-cols-2 gap-2 pt-1">
							<button
								type="button"
								onclick={() => (config.patents = true)}
								class="border py-2 text-xs font-semibold transition-colors {config.patents
									? 'border-[var(--accent)] bg-[var(--accent)] text-white'
									: 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'}"
							>
								{data.dict.wizard.yes}
							</button>
							<button
								type="button"
								onclick={() => (config.patents = false)}
								class="border py-2 text-xs font-semibold transition-colors {!config.patents
									? 'border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-canvas)]'
									: 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'}"
							>
								{data.dict.wizard.no}
							</button>
						</div>
					</div>

					<!-- Direct Product Yes/No -->
					<div class="space-y-3 py-5">
						<div class="space-y-1.5">
							<p class="text-sm font-semibold text-[var(--text-primary)]">
								{data.dict.wizard.questions.legal.directProductQ}
							</p>
							<p class="text-xs leading-relaxed text-[var(--text-secondary)]">
								{data.dict.wizard.questions.legal.directProductHelp}
							</p>
							<button
								type="button"
								onclick={() => (showDpDetail = !showDpDetail)}
								class="text-xs font-medium text-[var(--text-muted)] underline underline-offset-4 hover:text-[var(--text-primary)]"
							>
								{data.dict.wizard.questions.legal.directProductMoreLabel}
							</button>
							{#if showDpDetail}
								<p class="border-l-2 border-[var(--border-strong)] pl-3 text-xs leading-relaxed text-[var(--text-muted)]">
									{data.dict.wizard.questions.legal.directProductMoreDetail}
								</p>
							{/if}
						</div>
						<div class="grid max-w-xs grid-cols-2 gap-2 pt-1">
							<button
								type="button"
								onclick={() => (config.directProduct = true)}
								class="border py-2 text-xs font-semibold transition-colors {config.directProduct
									? 'border-[var(--accent)] bg-[var(--accent)] text-white'
									: 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'}"
							>
								{data.dict.wizard.yes}
							</button>
							<button
								type="button"
								onclick={() => (config.directProduct = false)}
								class="border py-2 text-xs font-semibold transition-colors {!config.directProduct
									? 'border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-canvas)]'
									: 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'}"
							>
								{data.dict.wizard.no}
							</button>
						</div>
					</div>
				</div>
			{:else}
				<div class="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
					<!-- TDM Yes/No -->
					<div class="space-y-3 py-5">
						<div class="space-y-1">
							<p class="text-sm font-semibold text-[var(--text-primary)]">
								{data.dict.wizard.questions.ai.tdmQ}
							</p>
							<p class="text-xs leading-relaxed text-[var(--text-secondary)]">
								{data.dict.wizard.questions.ai.tdmHelp}
							</p>
						</div>
						<div class="grid max-w-xs grid-cols-2 gap-2 pt-1">
							<button
								type="button"
								onclick={() => (config.tdmBan = true)}
								class="border py-2 text-xs font-semibold transition-colors {config.tdmBan
									? 'border-[var(--accent)] bg-[var(--accent)] text-white'
									: 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'}"
							>
								{data.dict.wizard.yes}
							</button>
							<button
								type="button"
								onclick={() => (config.tdmBan = false)}
								class="border py-2 text-xs font-semibold transition-colors {!config.tdmBan
									? 'border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-canvas)]'
									: 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'}"
							>
								{data.dict.wizard.no}
							</button>
						</div>
					</div>

					<!-- Cooling-Off Yes/No -->
					<div class="space-y-3 py-5">
						<div class="space-y-1">
							<p class="text-sm font-semibold text-[var(--text-primary)]">
								{data.dict.wizard.questions.ai.coolingOffQ}
							</p>
							<p class="text-xs leading-relaxed text-[var(--text-secondary)]">
								{data.dict.wizard.questions.ai.coolingOffHelp}
							</p>
						</div>
						<div class="grid max-w-xs grid-cols-2 gap-2 pt-1">
							<button
								type="button"
								onclick={() => (config.coolingOff = true)}
								class="border py-2 text-xs font-semibold transition-colors {config.coolingOff
									? 'border-[var(--accent)] bg-[var(--accent)] text-white'
									: 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'}"
							>
								{data.dict.wizard.yes}
							</button>
							<button
								type="button"
								onclick={() => (config.coolingOff = false)}
								class="border py-2 text-xs font-semibold transition-colors {!config.coolingOff
									? 'border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-canvas)]'
									: 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'}"
							>
								{data.dict.wizard.no}
							</button>
						</div>
					</div>
				</div>
			{/if}

			<!-- Back / Next Footer -->
			<div class="mt-7 flex items-center justify-between">
				{#if step > 0}
					<button
						type="button"
						onclick={() => (step -= 1)}
						class="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
					>
						<ArrowLeft class="h-3.5 w-3.5" />
						{data.dict.wizard.back}
					</button>
				{:else}
					<span></span>
				{/if}

				<button
					type="button"
					onclick={() => (step += 1)}
					class="inline-flex items-center gap-1.5 bg-[var(--text-primary)] px-4 py-2 text-xs font-semibold text-[var(--bg-canvas)] transition-opacity hover:opacity-90"
				>
					{step === 3 ? data.dict.wizard.finish : data.dict.wizard.next}
					<ArrowRight class="h-3.5 w-3.5" />
				</button>
			</div>
		</section>
	{:else}
		<!-- Step 4: Flat Final Result View (No Card) -->
		<div class="space-y-8">
			<section class="space-y-5">
				<div class="flex flex-wrap items-start justify-between gap-4">
					<div class="space-y-1.5">
						<p class="text-xs font-medium text-[var(--emerald-accent)]">
							{data.dict.wizard.questions.done.heading}
						</p>
						<div class="flex flex-wrap items-center gap-2.5">
							<h2 class="font-mono-code text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
								{currentId}
							</h2>
							<button
								type="button"
								onclick={copyCurrentId}
								class="inline-flex items-center gap-1 border border-[var(--border-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
							>
								{#if copiedId}
									<Check class="h-3.5 w-3.5 text-[var(--emerald-accent)]" />
									{data.dict.viewer.copied}
								{:else}
									<Copy class="h-3.5 w-3.5" />
									{data.dict.viewer.copyId}
								{/if}
							</button>
						</div>
						<p class="text-xs text-[var(--text-secondary)]">
							{data.dict.wizard.questions.done.subheading}
						</p>
					</div>

					<div class="flex flex-wrap items-center gap-2">
						<a
							href={`/${data.locale}/license/${currentId}`}
							class="inline-flex items-center gap-1.5 border border-[var(--border-strong)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
						>
							{data.dict.wizard.openLicensePage}
							<ExternalLink class="h-3.5 w-3.5" />
						</a>
						<button
							type="button"
							onclick={resetWizard}
							class="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
						>
							<RotateCcw class="h-3.5 w-3.5" />
							{data.dict.wizard.startOver}
						</button>
					</div>
				</div>

				<!-- Optional Copyright Inputs -->
				<div class="grid gap-3 border-t border-[var(--border-subtle)] pt-4 sm:grid-cols-4">
					<label class="space-y-1">
						<span class="text-[11px] font-medium text-[var(--text-muted)]">
							{data.dict.wizard.questions.done.yearLabel}
						</span>
						<input
							type="text"
							bind:value={year}
							placeholder="2026"
							class="font-mono-code w-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
						/>
					</label>
					<label class="space-y-1 sm:col-span-3">
						<span class="text-[11px] font-medium text-[var(--text-muted)]">
							{data.dict.wizard.questions.done.holderLabel}
						</span>
						<input
							type="text"
							bind:value={holder}
							placeholder={data.dict.wizard.questions.done.holderPlaceholder}
							class="w-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
						/>
					</label>
				</div>
			</section>

			<LicenseViewer license={generated} locale={data.locale} dict={data.dict} defaultTab="deed" />
		</div>
	{/if}
</div>
