<script lang="ts">
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>{data.dict.comparePage.title} — {data.dict.meta.siteName}</title>
	<meta name="description" content={data.dict.comparePage.subtitle} />
</svelte:head>

<div class="mx-auto max-w-4xl space-y-12 px-4 py-10 sm:px-6 sm:py-12">
	<header class="space-y-2 border-b border-[var(--border-subtle)] pb-6">
		<h1 class="font-serif-editorial text-3xl font-bold tracking-tight text-[var(--text-primary)]">
			{data.dict.comparePage.title}
		</h1>
		<p class="text-sm text-[var(--text-secondary)]">
			{data.dict.comparePage.subtitle}
		</p>
	</header>

	<!-- ID Grammar (Flat) -->
	<section class="space-y-4">
		<h2 class="font-mono-code text-sm font-bold text-[var(--text-primary)]">
			{data.dict.comparePage.grammarTitle}
		</h2>

		<div class="overflow-x-auto">
			<table class="w-full border-collapse text-left text-xs">
				<thead>
					<tr class="border-b border-[var(--border-strong)] text-[var(--text-muted)]">
						<th class="py-2 pr-4 font-semibold">{data.dict.comparePage.grammarCols.segment}</th>
						<th class="py-2 pr-4 font-semibold">{data.dict.comparePage.grammarCols.meaning}</th>
						<th class="py-2 font-semibold">{data.dict.comparePage.grammarCols.values}</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-[var(--border-subtle)]">
					{#each data.dict.comparePage.grammarParts as part}
						<tr>
							<td class="py-2.5 pr-4">
								<span class="font-mono-code font-bold text-[var(--accent)]">{part.token}</span>
							</td>
							<td class="py-2.5 pr-4 text-[var(--text-primary)]">{part.meaning}</td>
							<td class="py-2.5 text-[var(--text-secondary)]">{part.values}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</section>

	<!-- Packaging & SPDX Declarations (Flat) -->
	<section class="space-y-4">
		<h2 class="font-serif-editorial text-xl font-bold text-[var(--text-primary)]">
			{data.dict.comparePage.packagingTitle}
		</h2>

		<div class="overflow-x-auto">
			<table class="w-full border-collapse text-left text-xs">
				<thead>
					<tr class="border-b border-[var(--border-strong)] text-[var(--text-muted)]">
						<th class="py-2 pr-4 font-semibold">{data.dict.comparePage.packagingCols.context}</th>
						<th class="py-2 font-semibold">{data.dict.comparePage.packagingCols.usage}</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-[var(--border-subtle)]">
					{#each data.dict.comparePage.packagingRows as row}
						<tr>
							<td class="py-2.5 pr-4 font-medium text-[var(--text-primary)]">{row.context}</td>
							<td class="font-mono-code py-2.5 text-[var(--text-secondary)]">{row.usage}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</section>

	<!-- Compact Comparison Table (Flat) -->
	<section class="space-y-4">
		<h2 class="font-serif-editorial text-xl font-bold text-[var(--text-primary)]">
			{data.dict.comparePage.matrixTitle}
		</h2>

		<div class="overflow-x-auto">
			<table class="w-full min-w-[600px] border-collapse text-left text-xs">
				<thead>
					<tr class="border-b border-[var(--border-strong)] text-[var(--text-primary)]">
						<th class="py-2.5 pr-4 font-bold">{data.dict.comparePage.matrixFirstCol}</th>
						<th class="py-2.5 px-3 font-bold">
							<a href={`/${data.locale}/license/NA0-N-S3-PT-DP-CO`} class="hover:text-[var(--accent)]">
								{data.dict.presets.nacl.name}
							</a>
						</th>
						<th class="py-2.5 px-3 font-bold">
							<a href={`/${data.locale}/license/NA0-P-S1-TM`} class="hover:text-[var(--accent)]">
								{data.dict.presets['permissive-tdm'].name}
							</a>
						</th>
						<th class="py-2.5 px-3 font-bold">
							<a href={`/${data.locale}/license/NA0-P-S1-PT-TM`} class="hover:text-[var(--accent)]">
								{data.dict.presets['permissive-patents'].name}
							</a>
						</th>
						<th class="py-2.5 px-3 font-bold text-[var(--text-muted)]">MIT</th>
						<th class="py-2.5 pl-3 font-bold text-[var(--text-muted)]">AGPLv3</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-[var(--border-subtle)]">
					{#each data.dict.comparePage.rows as row, idx}
						<tr class={idx === 0 ? 'font-mono-code bg-[var(--bg-subtle)]/50 font-semibold' : ''}>
							<td class="py-2.5 pr-4 font-sans font-medium text-[var(--text-primary)]">{row.feature}</td>
							<td class="py-2.5 px-3 text-[var(--text-secondary)]">{row.nacl}</td>
							<td class="py-2.5 px-3 text-[var(--text-secondary)]">{row.permissiveTdm}</td>
							<td class="py-2.5 px-3 text-[var(--text-secondary)]">{row.permissivePatents}</td>
							<td class="py-2.5 px-3 text-[var(--text-muted)]">{row.mit}</td>
							<td class="py-2.5 pl-3 text-[var(--text-muted)]">{row.agpl}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
		<p class="text-xs leading-relaxed text-[var(--text-muted)]">
			{data.dict.comparePage.matrixFootnote}
		</p>
	</section>

	<p class="border-t border-[var(--border-subtle)] pt-5 text-xs leading-relaxed text-[var(--text-muted)]">
		<strong class="text-[var(--text-secondary)]">{data.dict.comparePage.legalNoteTitle}:</strong>
		{data.dict.comparePage.legalNoteBody}
	</p>
</div>
