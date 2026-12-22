<script lang="ts">
	import type { Dictionary } from '$lib/i18n';
	import type { Locale } from '$lib/license';

	let { locale, dict }: { locale: Locale; dict: Dictionary } = $props();
</script>

<footer class="mt-20 border-t border-[var(--border-subtle)]">
	<div class="mx-auto flex max-w-4xl flex-col items-start justify-between gap-3 px-4 py-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:px-6">
		<p>{dict.footer.disclaimer}</p>
		<div class="flex items-center gap-4">
			<a href={`/${locale}/compare`} class="hover:text-[var(--text-primary)]">{dict.nav.compare}</a>
			<a href={`/${locale}/catalog`} class="hover:text-[var(--text-primary)]">{dict.footer.indexLink}</a>
		</div>
	</div>
</footer>
