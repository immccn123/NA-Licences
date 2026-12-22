<script lang="ts">
	import LicenseViewer from '$lib/components/LicenseViewer.svelte';
	import { generateLicense } from '$lib/license';
	import { Check, ChevronDown, ChevronUp, Copy, SlidersHorizontal } from '@lucide/svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	let showPersonalize = $state(false);
	let year = $state('');
	let holder = $state('');
	let copiedId = $state(false);

	let liveLicense = $derived(
		year.trim() || holder.trim() ? generateLicense(data.config, { year, holder }) : data.license
	);

	async function copyId() {
		try {
			await navigator.clipboard.writeText(data.license.id);
			copiedId = true;
			setTimeout(() => (copiedId = false), 1600);
		} catch {}
	}
</script>

<svelte:head>
	<title>{data.license.id} — {data.dict.meta.siteName}</title>
	<meta
		name="description"
		content={`${data.license.officialTitle} (${data.license.id}) — ${data.dict.bases[data.config.base].name}, ${data.dict.scopes[data.config.scope].name}.`}
	/>
</svelte:head>

<div class="mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-6 sm:py-12">
	<!-- Clean Editorial Header -->
	<header class="space-y-4">
		<div class="flex flex-wrap items-start justify-between gap-4">
			<div class="space-y-1.5">
				<div class="flex flex-wrap items-center gap-2.5">
					<h1 class="font-mono-code text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
						{data.license.id}
					</h1>
					<button
						type="button"
						onclick={copyId}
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
				<p class="font-serif-editorial text-lg text-[var(--text-secondary)]">
					{data.license.officialTitle}
				</p>
			</div>

			<a
				href={`/${data.locale}?id=${data.license.id}`}
				class="inline-flex items-center gap-1.5 border border-[var(--border-strong)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
			>
				<SlidersHorizontal class="h-3.5 w-3.5" />
				{data.dict.licensePage.editInChooser}
			</a>
		</div>

		<!-- Active clause tags + Optional Personalize toggle -->
		<div class="flex flex-wrap items-center justify-between gap-3">
			<div class="flex flex-wrap gap-1.5 text-xs">
				<span class="bg-[var(--bg-subtle)] px-2.5 py-1 font-medium text-[var(--text-primary)]">
					{data.dict.bases[data.config.base].name}
				</span>
				<span class="bg-[var(--bg-subtle)] px-2.5 py-1 font-medium text-[var(--text-primary)]">
					{data.dict.scopes[data.config.scope].name}
				</span>
				{#if data.config.patents}
					<span class="border-l-2 border-l-[var(--accent)] bg-[var(--accent-soft)] px-2.5 py-1 font-medium text-[var(--accent-strong)]">
						{data.dict.modifiers.PT.shortName}
					</span>
				{/if}
				{#if data.config.directProduct}
					<span class="border-l-2 border-l-[var(--accent)] bg-[var(--accent-soft)] px-2.5 py-1 font-medium text-[var(--accent-strong)]">
						{data.dict.modifiers.DP.shortName}
					</span>
				{/if}
				{#if data.config.tdmBan}
					<span class="border-l-2 border-l-[var(--accent)] bg-[var(--accent-soft)] px-2.5 py-1 font-medium text-[var(--accent-strong)]">
						{data.dict.modifiers.TM.shortName}
					</span>
				{/if}
				{#if data.config.coolingOff}
					<span class="border-l-2 border-l-[var(--accent)] bg-[var(--accent-soft)] px-2.5 py-1 font-medium text-[var(--accent-strong)]">
						{data.dict.modifiers.CO.shortName}
					</span>
				{/if}
			</div>

			<button
				type="button"
				onclick={() => (showPersonalize = !showPersonalize)}
				class="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]"
			>
				{data.dict.licensePage.personalizeToggle}
				{#if showPersonalize}
					<ChevronUp class="h-3.5 w-3.5" />
				{:else}
					<ChevronDown class="h-3.5 w-3.5" />
				{/if}
			</button>
		</div>

		{#if showPersonalize}
			<div class="grid gap-3 border-t border-[var(--border-subtle)] pt-4 sm:grid-cols-4">
				<label class="space-y-1">
					<span class="text-[11px] font-medium text-[var(--text-muted)]">
						{data.dict.licensePage.yearLabel}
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
						{data.dict.licensePage.holderLabel}
					</span>
					<input
						type="text"
						bind:value={holder}
						placeholder={data.dict.licensePage.holderPlaceholder}
						class="w-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
					/>
				</label>
			</div>
		{/if}
	</header>

	<!-- Main Deed / Legal Text / Apply Viewer -->
	<LicenseViewer license={liveLicense} locale={data.locale} dict={data.dict} defaultTab="deed" />

	<!-- Quiet Adjacent Clause Tweaks -->
	<section class="space-y-2.5 border-t border-[var(--border-subtle)] pt-6">
		<h2 class="text-xs font-semibold text-[var(--text-muted)]">
			{data.dict.licensePage.relatedTitle}
		</h2>
		<div class="flex flex-wrap gap-2">
			{#each data.neighbors as neighbor}
				<a
					href={`/${data.locale}/license/${neighbor.id}`}
					class="border border-[var(--border-subtle)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
				>
					{data.dict.licensePage.neighborActions[neighbor.labelKey] ?? neighbor.id}
				</a>
			{/each}
		</div>
	</section>
</div>
