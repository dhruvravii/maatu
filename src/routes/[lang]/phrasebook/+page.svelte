<script lang="ts">
	import PhraseView from '#lib/components/PhraseView.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const pack = $derived(data.pack);
	let q = $state('');
	// Search the phrasebook plus every word taught in the course.
	const sections = $derived([
		...(pack.phrasebook ?? []),
		{ title: 'All course vocabulary', items: pack.units.flatMap((u) => u.lessons.flatMap((l) => l.vocab)) }
	]);
	const match = (s: string) => s.toLowerCase().includes(q.trim().toLowerCase());
</script>

<div class="page stack">
	<h1>Phrasebook</h1>
	<input class="text-input" placeholder="Search English or romanized…" bind:value={q} autocapitalize="off" autocomplete="off" />
	{#each sections as s (s.title)}
		{@const items = s.items.filter((p) => !q || match(p.en) || match(p.r))}
		{#if items.length && (q || s.title !== 'All course vocabulary')}
			<section class="card stack">
				<h2>{s.title}</h2>
				{#each items.slice(0, 80) as p, i (i)}<PhraseView phrase={p} size="sm" />{/each}
			</section>
		{/if}
	{/each}
	{#if !q}<p class="tiny muted">Search to include all {sections.at(-1)?.items.length} words from the course.</p>{/if}
</div>
