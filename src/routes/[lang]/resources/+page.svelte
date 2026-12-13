<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const pack = $derived(data.pack);
	const usedBy = (id: string) => pack.units.filter((u) => u.sources?.some((s) => s.resource === id)).length;
</script>

<div class="page stack">
	<h1>Textbooks & resources</h1>
	<p class="muted">
		The curriculum follows the sequencing and grammatical analysis of these works. The exercises themselves are original — nothing is copied from the books —
		so they’re worth getting for deeper study.
	</p>
	{#each pack.resources as r (r.id)}
		<article class="card">
			<div class="row between">
				<span class="chip">{r.kind}</span>
				{#if usedBy(r.id)}<span class="tiny muted">cited in {usedBy(r.id)} units</span>{/if}
			</div>
			<h2>{#if r.url}<a href={r.url} target="_blank" rel="noopener">{r.title}</a>{:else}{r.title}{/if}</h2>
			<p class="small muted">{r.author}{r.year ? `, ${r.year}` : ''}</p>
			<p class="small">{r.why}</p>
		</article>
	{/each}
</div>

<style>
	.between {
		justify-content: space-between;
	}
	h2 {
		margin-top: 8px;
		font-size: 1.1rem;
	}
	article p {
		margin: 0 0 4px;
	}
</style>
