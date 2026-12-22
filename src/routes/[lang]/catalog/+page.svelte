<script lang="ts">
	import {
		ALL_LICENSES,
		CLAUSE_MODIFIERS,
		EXCLUSION_SCOPES,
		LICENSE_BASES,
		type ClauseModifier,
		type ExclusionScope,
		type LicenseBase
	} from '$lib/license';
	import { ArrowUpRight, Search } from '@lucide/svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	let searchQuery = $state('');
	let selectedBase = $state<LicenseBase | 'ALL'>('ALL');
	let selectedScope = $state<ExclusionScope | 'ALL'>('ALL');
	let requiredMods = $state<Record<ClauseModifier, boolean>>({
		PT: false,
		DP: false,
		TM: false,
		CO: false
	});

	let filteredLicenses = $derived.by(() => {
		const q = searchQuery.trim().toLowerCase();
		return ALL_LICENSES.filter(({ id, config }) => {
			if (selectedBase !== 'ALL' && config.base !== selectedBase) return false;
			if (selectedScope !== 'ALL' && config.scope !== selectedScope) return false;
			if (requiredMods.PT && !config.patents) return false;
			if (requiredMods.DP && !config.directProduct) return false;
			if (requiredMods.TM && !config.tdmBan) return false;
			if (requiredMods.CO && !config.coolingOff) return false;
			if (q && !id.toLowerCase().includes(q)) return false;
			return true;
		});
	});

	function resetFilters() {
		searchQuery = '';
		selectedBase = 'ALL';
		selectedScope = 'ALL';
		requiredMods = { PT: false, DP: false, TM: false, CO: false };
	}
</script>

<svelte:head>
	<title>{data.dict.catalogPage.title} — {data.dict.meta.siteName}</title>
	<meta name="description" content={data.dict.catalogPage.subtitle} />
</svelte:head>

<div class="mx-auto max-w-4xl space-y-6 px-4 py-10 sm:px-6 sm:py-12">
	<header class="space-y-1.5">
		<h1 class="font-serif-editorial text-3xl font-bold tracking-tight text-[var(--text-primary)]">
			{data.dict.catalogPage.title}
		</h1>
		<p class="text-sm text-[var(--text-secondary)]">
			{data.dict.catalogPage.subtitle}
		</p>
	</header>

	<!-- Minimal Flat Filter Bar -->
	<div class="space-y-3 border-y border-[var(--border-subtle)] py-4">
		<div class="flex flex-wrap items-center gap-2">
			<div class="relative flex-1 min-w-[200px]">
				<Search class="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
				<input
					type="search"
					bind:value={searchQuery}
					placeholder={data.dict.catalogPage.searchPlaceholder}
					class="w-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-1.5 pr-3 pl-8 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
				/>
			</div>
			<button
				type="button"
				onclick={resetFilters}
				class="px-2.5 py-1.5 text-xs font-medium text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
			>
				{data.dict.catalogPage.reset}
			</button>
		</div>

		<div class="flex flex-wrap items-center gap-1.5 text-xs">
			{#each LICENSE_BASES as b}
				<button
					type="button"
					onclick={() => (selectedBase = selectedBase === b ? 'ALL' : b)}
					class="font-mono-code px-2 py-1 font-semibold transition-colors {selectedBase === b
						? 'bg-[var(--accent)] text-white'
						: 'bg-[var(--bg-subtle)] text-[var(--text-secondary)]'}"
				>
					{b}
				</button>
			{/each}
			<span class="mx-1 text-[var(--border-strong)]">|</span>
			{#each EXCLUSION_SCOPES as s}
				<button
					type="button"
					onclick={() => (selectedScope = selectedScope === s ? 'ALL' : s)}
					class="font-mono-code px-2 py-1 font-semibold transition-colors {selectedScope === s
						? 'bg-[var(--accent)] text-white'
						: 'bg-[var(--bg-subtle)] text-[var(--text-secondary)]'}"
				>
					{s}
				</button>
			{/each}
			<span class="mx-1 text-[var(--border-strong)]">|</span>
			{#each CLAUSE_MODIFIERS as mod}
				<button
					type="button"
					onclick={() => (requiredMods[mod] = !requiredMods[mod])}
					class="font-mono-code px-2 py-1 font-semibold transition-colors {requiredMods[mod]
						? 'bg-[var(--accent)] text-white'
						: 'bg-[var(--bg-subtle)] text-[var(--text-secondary)]'}"
				>
					+{mod}
				</button>
			{/each}
		</div>
	</div>

	{#if filteredLicenses.length === 0}
		<p class="py-10 text-center text-sm text-[var(--text-muted)]">
			{data.dict.catalogPage.emptyState}
		</p>
	{:else}
		<div class="divide-y divide-[var(--border-subtle)] border-b border-[var(--border-subtle)]">
			{#each filteredLicenses as item (item.id)}
				<a
					href={`/${data.locale}/license/${item.id}`}
					class="flex items-center justify-between gap-4 border-l-2 border-l-transparent px-3 py-3 text-xs transition-colors hover:border-l-[var(--accent)] hover:bg-[var(--bg-subtle)]/60"
				>
					<div class="flex flex-wrap items-center gap-3">
						<span class="font-mono-code font-bold text-[var(--text-primary)]">{item.id}</span>
						<span class="text-[var(--text-muted)]">
							{data.dict.bases[item.config.base].name} / {data.dict.scopes[item.config.scope].name}
						</span>
					</div>
					<ArrowUpRight class="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
				</a>
			{/each}
		</div>
	{/if}
</div>
