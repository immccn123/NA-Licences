<script lang="ts">
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';

	onMount(() => {
		const navLang = (navigator.language || 'en').toLowerCase();
		if (navLang.startsWith('zh')) {
			goto('/zh', { replaceState: true });
		} else if (navLang.startsWith('ja')) {
			goto('/ja', { replaceState: true });
		} else {
			goto('/en', { replaceState: true });
		}
	});
</script>

<svelte:head>
	<title>NA-Licenses — Modular Non-Anthropic License Chooser (NA0)</title>
	<meta name="description" content="Modular Non-Anthropic License Chooser (NA0)." />
</svelte:head>

<div class="flex min-h-screen flex-col items-center justify-center px-4 text-center">
	<div class="max-w-md space-y-6">
		<div class="inline-flex items-center gap-2">
			<span class="font-mono-code bg-[var(--text-primary)] px-2.5 py-1 text-sm font-bold text-[var(--bg-canvas)]">
				NA<span class="text-[var(--accent)]">0</span>
			</span>
			<span class="font-serif-editorial text-2xl font-semibold">NA-Licenses</span>
		</div>
		<p class="text-sm text-[var(--text-secondary)]">
			Choose your preferred language to launch the NA0 License Chooser.
		</p>
		<div class="grid grid-cols-3 gap-2">
			<a
				href="/en"
				class="border border-[var(--border-subtle)] px-3 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
			>
				English
			</a>
			<a
				href="/zh"
				class="border border-[var(--border-subtle)] px-3 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
			>
				简体中文
			</a>
			<a
				href="/ja"
				class="border border-[var(--border-subtle)] px-3 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
			>
				日本語
			</a>
		</div>
	</div>
</div>
