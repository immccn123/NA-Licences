<script lang="ts">
	import Footer from '$lib/components/Footer.svelte';
	import Navbar from '$lib/components/Navbar.svelte';
	import { browser } from '$app/environment';
	import type { Snippet } from 'svelte';
	import type { LayoutData } from './$types';

	let { data, children }: { data: LayoutData; children: Snippet } = $props();

	$effect(() => {
		if (browser) {
			document.documentElement.lang = data.dict.htmlLang;
		}
	});
</script>

<div class="flex min-h-screen flex-col">
	<Navbar locale={data.locale} dict={data.dict} />
	<main class="flex-1">
		{@render children()}
	</main>
	<Footer locale={data.locale} dict={data.dict} />
</div>
