<script lang="ts">
	import type { Dictionary } from '$lib/i18n';
	import type { GeneratedLicense, Locale } from '$lib/license';
	import { Check, Copy, Download, FileCode2 } from '@lucide/svelte';
	import { onMount } from 'svelte';

	let {
		license,
		locale,
		dict,
		defaultTab = 'deed'
	}: {
		license: GeneratedLicense;
		locale: Locale;
		dict: Dictionary;
		defaultTab?: 'deed' | 'legal' | 'apply';
	} = $props();

	let activeTab = $state<'deed' | 'legal' | 'apply'>('deed');
	let includeGuide = $state(false);
	let copiedKey = $state<string | null>(null);
	let siteOrigin = $state('');

	onMount(() => {
		siteOrigin = window.location.origin;
	});

	let rawLicenseUrl = $derived(
		siteOrigin ? new URL(`/raw/${license.id}.txt`, siteOrigin).href : `/raw/${license.id}.txt`
	);
	let curlCommand = $derived(`curl -fsSL "${rawLicenseUrl}" -o LICENSE`);

	$effect(() => {
		activeTab = defaultTab;
	});

	let displayLicenseText = $derived(
		includeGuide ? license.fullDocumentWithGuide : `${license.fullText}\n`
	);

	async function copyText(key: string, text: string) {
		try {
			await navigator.clipboard.writeText(text);
			copiedKey = key;
			setTimeout(() => {
				if (copiedKey === key) copiedKey = null;
			}, 1800);
		} catch {
			// ignore clipboard errors
		}
	}

	function downloadLicenseFile() {
		const blob = new Blob([displayLicenseText], { type: 'text/plain;charset=utf-8' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = `LICENSE-${license.id}.txt`;
		document.body.appendChild(a);
		a.click();
		a.remove();
		URL.revokeObjectURL(url);
	}

	let permissionsList = $derived.by(() => {
		const items = [
			dict.deedItems.permCommercial,
			dict.deedItems.permModify,
			dict.deedItems.permDistribute
		];
		if (license.config.base === 'P') items.push(dict.deedItems.permSublicense);
		if (license.config.patents) items.push(dict.deedItems.permPatent);
		return items;
	});

	let conditionsList = $derived.by(() => {
		const items = [dict.deedItems.condAttribution];
		if (license.config.base === 'P') {
			items.push(dict.deedItems.condFlowDown);
		} else {
			items.push(dict.deedItems.condShareAlike);
		}
		if (license.config.base === 'N') {
			items.push(dict.deedItems.condNetworkCopyleft);
		}
		items.push(dict.deedItems.condNoLaundering);
		return items;
	});

	let exclusionsList = $derived.by(() => {
		const items = [dict.deedItems.exclCore];
		if (license.config.scope === 'S2' || license.config.scope === 'S3') {
			items.push(dict.deedItems.exclCapital);
		}
		if (license.config.scope === 'S3') {
			items.push(dict.deedItems.exclCustomers);
		}
		if (license.config.tdmBan) items.push(dict.deedItems.exclTdm);
		if (license.config.directProduct) items.push(dict.deedItems.exclDirectProduct);
		if (license.config.coolingOff) items.push(dict.deedItems.exclCoolingOff);
		return items;
	});

	let limitationsList = $derived.by(() => {
		const terminationNote = license.config.patents
			? dict.deedItems.limAutoTerminationWithPatent
			: dict.deedItems.limAutoTermination;
		const items = [terminationNote, dict.deedItems.limNoWarranty];
		if (license.config.patents) {
			items.splice(1, 0, dict.deedItems.limPatentRetaliation);
		}
		return items;
	});
</script>

<div class="space-y-6">
	<!-- Flat Hairline Action & Tab Bar -->
	<div class="flex flex-wrap items-center justify-between gap-3 border-y border-[var(--border-subtle)] py-2.5">
		<div class="flex items-center gap-1" role="tablist">
			<button
				type="button"
				role="tab"
				aria-selected={activeTab === 'deed'}
				onclick={() => (activeTab = 'deed')}
				class="border-b-2 px-3 py-1.5 text-xs font-semibold transition-colors {activeTab === 'deed'
					? 'border-[var(--accent)] text-[var(--text-primary)]'
					: 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'}"
			>
				{dict.viewer.tabDeed}
			</button>
			<button
				type="button"
				role="tab"
				aria-selected={activeTab === 'legal'}
				onclick={() => (activeTab = 'legal')}
				class="border-b-2 px-3 py-1.5 text-xs font-semibold transition-colors {activeTab === 'legal'
					? 'border-[var(--accent)] text-[var(--text-primary)]'
					: 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'}"
			>
				{dict.viewer.tabLegal}
			</button>
			<button
				type="button"
				role="tab"
				aria-selected={activeTab === 'apply'}
				onclick={() => (activeTab = 'apply')}
				class="border-b-2 px-3 py-1.5 text-xs font-semibold transition-colors {activeTab === 'apply'
					? 'border-[var(--accent)] text-[var(--text-primary)]'
					: 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'}"
			>
				{dict.viewer.tabApply}
			</button>
		</div>

		<div class="flex flex-wrap items-center gap-2">
			<button
				type="button"
				onclick={() => copyText('full', displayLicenseText)}
				class="inline-flex items-center gap-1.5 border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
			>
				{#if copiedKey === 'full'}
					<Check class="h-3.5 w-3.5 text-[var(--emerald-accent)]" />
					{dict.viewer.copied}
				{:else}
					<Copy class="h-3.5 w-3.5" />
					{dict.viewer.copyText}
				{/if}
			</button>
			<button
				type="button"
				onclick={downloadLicenseFile}
				class="inline-flex items-center gap-1.5 bg-[var(--accent)] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
			>
				<Download class="h-3.5 w-3.5" />
				{dict.viewer.download}
			</button>
			<a
				href={`/raw/${license.id}.txt`}
				target="_blank"
				rel="noopener noreferrer"
				class="inline-flex items-center gap-1 border border-[var(--border-subtle)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
			>
				<FileCode2 class="h-3.5 w-3.5" />
				{dict.viewer.rawText}
			</a>
		</div>
	</div>

	<!-- Body (Flat, No Card) -->
	{#if activeTab === 'deed'}
		<div class="space-y-8">
			<div class="grid gap-8 sm:grid-cols-2">
				<div class="space-y-2.5 border-l-2 border-[var(--emerald-accent)] pl-4">
					<h3 class="text-xs font-bold uppercase tracking-wider text-[var(--emerald-accent)]">
						{dict.viewer.permissionsTitle}
					</h3>
					<ul class="space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
						{#each permissionsList as item}
							<li>{item}</li>
						{/each}
					</ul>
				</div>

				<div class="space-y-2.5 border-l-2 border-[var(--blue-accent)] pl-4">
					<h3 class="text-xs font-bold uppercase tracking-wider text-[var(--blue-accent)]">
						{dict.viewer.conditionsTitle}
					</h3>
					<ul class="space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
						{#each conditionsList as item}
							<li>{item}</li>
						{/each}
					</ul>
				</div>

				<div class="space-y-2.5 border-l-4 border-[var(--accent)] bg-[var(--accent-soft)]/40 py-3 pr-4 pl-4">
					<h3 class="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
						{dict.viewer.exclusionsTitle}
					</h3>
					<ul class="space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
						{#each exclusionsList as item}
							<li>{item}</li>
						{/each}
					</ul>
				</div>

				<div class="space-y-2.5 border-l-2 border-[var(--border-strong)] pl-4">
					<h3 class="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
						{dict.viewer.limitationsTitle}
					</h3>
					<ul class="space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
						{#each limitationsList as item}
							<li>{item}</li>
						{/each}
					</ul>
				</div>
			</div>

			<p class="border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--text-muted)]">
				{dict.viewer.deedNote}
			</p>
		</div>
	{:else if activeTab === 'legal'}
		<div class="space-y-4">
			<div class="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
				<span>{locale !== 'en' ? dict.viewer.englishOnlyNote : license.spdxRef}</span>
				<label class="inline-flex cursor-pointer items-center gap-2 select-none">
					<input type="checkbox" bind:checked={includeGuide} class="accent-[var(--accent)]" />
					{dict.viewer.includeGuide}
				</label>
			</div>

			<pre
				class="legal-scroll font-mono-code overflow-x-auto border-l-2 border-[var(--border-strong)] bg-[var(--bg-code)] p-5 text-[12.5px] leading-relaxed whitespace-pre-wrap text-[var(--text-primary)]"
			>{displayLicenseText}</pre>
		</div>
	{:else}
		<div class="space-y-6">
			<div class="space-y-2">
				<div class="flex items-center justify-between text-xs font-semibold text-[var(--text-primary)]">
					<span>{dict.viewer.applyFile}</span>
					<button
						type="button"
						onclick={() => copyText('curl', curlCommand)}
						class="text-[var(--text-muted)] hover:text-[var(--text-primary)]"
					>
						{copiedKey === 'curl' ? dict.viewer.copied : dict.viewer.copy}
					</button>
				</div>
				<pre class="font-mono-code overflow-x-auto bg-[var(--bg-code)] p-3.5 text-xs text-[var(--text-primary)]">{curlCommand}</pre>
				<p class="text-xs leading-relaxed text-[var(--text-muted)]">
					{dict.viewer.applyFileNote}
				</p>
			</div>

			<div class="space-y-2">
				<div class="flex items-center justify-between text-xs font-semibold text-[var(--text-primary)]">
					<span>{dict.viewer.applyHeader}</span>
					<button
						type="button"
						onclick={() => copyText('header', license.sourceHeader)}
						class="text-[var(--text-muted)] hover:text-[var(--text-primary)]"
					>
						{copiedKey === 'header' ? dict.viewer.copied : dict.viewer.copy}
					</button>
				</div>
				<pre class="font-mono-code overflow-x-auto bg-[var(--bg-code)] p-3.5 text-xs leading-relaxed text-[var(--text-primary)]">{license.sourceHeader}</pre>
			</div>

			<div class="space-y-2">
				<div class="flex items-center justify-between text-xs font-semibold text-[var(--text-primary)]">
					<span>{dict.viewer.applyPackageManifests}</span>
				</div>
				<pre class="font-mono-code overflow-x-auto bg-[var(--bg-code)] p-3.5 text-xs leading-relaxed text-[var(--text-primary)]"># package.json (npm)
"license": "SEE LICENSE IN LICENSE"

# Cargo.toml (Rust)
license-file = "LICENSE"</pre>
			</div>

			<div class="space-y-2">
				<div class="flex items-center justify-between text-xs font-semibold text-[var(--text-primary)]">
					<span>{dict.viewer.applyBadge}</span>
					<button
						type="button"
						onclick={() => copyText('badge', license.readmeBadgeMarkdown)}
						class="text-[var(--text-muted)] hover:text-[var(--text-primary)]"
					>
						{copiedKey === 'badge' ? dict.viewer.copied : dict.viewer.copy}
					</button>
				</div>
				<pre class="font-mono-code overflow-x-auto bg-[var(--bg-code)] p-3.5 text-xs text-[var(--text-primary)]">{license.readmeBadgeMarkdown}</pre>
			</div>

			{#if license.config.tdmBan}
				<div class="space-y-2">
					<div class="flex items-center justify-between text-xs font-semibold text-[var(--text-primary)]">
						<span>{dict.viewer.applyRobots}</span>
						<button
							type="button"
							onclick={() => copyText('robots', license.robotsTxtSnippet)}
							class="text-[var(--text-muted)] hover:text-[var(--text-primary)]"
						>
							{copiedKey === 'robots' ? dict.viewer.copied : dict.viewer.copy}
						</button>
					</div>
					<pre class="font-mono-code overflow-x-auto bg-[var(--bg-code)] p-3.5 text-xs leading-relaxed text-[var(--text-primary)]">{license.robotsTxtSnippet}</pre>
				</div>
			{/if}
		</div>
	{/if}
</div>
