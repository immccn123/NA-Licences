<script lang="ts">
	import { page } from '$app/state';
	import { getAllLocales, getDictionary, switchLocalePath, type Dictionary } from '$lib/i18n';
	import type { Locale } from '$lib/license';
	import { Moon, Sun } from '@lucide/svelte';
	import { onMount } from 'svelte';

	let { locale, dict }: { locale: Locale; dict: Dictionary } = $props();

	let isDark = $state(false);
	const locales = getAllLocales();

	onMount(() => {
		isDark = document.documentElement.classList.contains('dark');
	});

	function toggleTheme() {
		isDark = !isDark;
		document.documentElement.classList.toggle('dark', isDark);
		try {
			localStorage.setItem('na-theme', isDark ? 'dark' : 'light');
		} catch {}
	}

	function isActive(targetPath: string, exact = false): boolean {
		const path = page.url.pathname;
		if (exact) return path === targetPath || path === `${targetPath}/`;
		return path === targetPath || path.startsWith(`${targetPath}/`);
	}
</script>

<header class="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/90 backdrop-blur-md">
	<div class="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
		<div class="flex items-center gap-6">
			<a href={`/${locale}`} class="flex items-center gap-2">
				<span
					class="font-mono-code bg-[var(--text-primary)] px-1.5 py-0.5 text-xs font-bold tracking-wider text-[var(--bg-canvas)]"
				>
					NA<span class="text-[var(--accent)]">0</span>
				</span>
				<span class="font-serif-editorial text-lg font-semibold tracking-tight text-[var(--text-primary)]">
					{dict.meta.siteName}
				</span>
			</a>

			<nav class="flex items-center gap-1" aria-label="Main navigation">
				<a
					href={`/${locale}`}
					class="px-2.5 py-1.5 text-xs font-medium transition-colors sm:text-sm {isActive(`/${locale}`, true)
						? 'bg-[var(--bg-subtle)] text-[var(--text-primary)]'
						: 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}"
				>
					{dict.nav.chooser}
				</a>
				<a
					href={`/${locale}/compare`}
					class="px-2.5 py-1.5 text-xs font-medium transition-colors sm:text-sm {isActive(`/${locale}/compare`)
						? 'bg-[var(--bg-subtle)] text-[var(--text-primary)]'
						: 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}"
				>
					{dict.nav.compare}
				</a>
			</nav>
		</div>

		<div class="flex items-center gap-2">
			<div
				class="inline-flex items-center border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5"
				role="group"
				aria-label="Language"
			>
				{#each locales as target}
					<a
						href={switchLocalePath(page.url.pathname, target)}
						class="px-2 py-1 text-xs font-medium transition-colors {target === locale
							? 'bg-[var(--text-primary)] text-[var(--bg-canvas)]'
							: 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}"
						hreflang={getDictionary(target).htmlLang}
					>
						{getDictionary(target).localeShort}
					</a>
				{/each}
			</div>

			<button
				type="button"
				onclick={toggleTheme}
				class="inline-flex h-8 w-8 items-center justify-center border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
				aria-label="Toggle theme"
			>
				{#if isDark}
					<Sun class="h-4 w-4" />
				{:else}
					<Moon class="h-4 w-4" />
				{/if}
			</button>
		</div>
	</div>
</header>
