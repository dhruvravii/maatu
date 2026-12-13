<script lang="ts">
	import { resolve } from '$app/paths';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const pack = $derived(data.pack);
</script>

<div class="page stack">
	<h1>Grammar drills</h1>
	<p class="muted">Generated from the grammar engine, so they never run out. Use them after each unit until the forms come without thinking — then say them out loud.</p>
	{#each pack.drills as d (d.id)}
		<a class="card drill" href={resolve('/[lang]/practice/[drill]', { lang: pack.code, drill: d.id })}>
			<strong>{d.title}</strong>
			<span class="small muted">{d.description}</span>
		</a>
	{/each}
</div>

<style>
	.drill {
		display: flex;
		flex-direction: column;
		gap: 2px;
		text-decoration: none;
		color: inherit;
	}
</style>
