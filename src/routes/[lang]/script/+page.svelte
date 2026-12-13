<script lang="ts">
	import AudioButton from '#lib/components/AudioButton.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const pack = $derived(data.pack);
	let input = $state('naanu kannaDa kalitiddiini');
</script>

<div class="page stack">
	<h1>{pack.script.name} script & sounds</h1>
	<p class="muted">
		This course is spoken-first, so everything is romanized. The script is shown alongside so you absorb it gradually; it’s almost perfectly phonetic,
		which also makes it the best guide to pronunciation.
	</p>

	<section class="card stack">
		<h2>Try it</h2>
		<input class="text-input" bind:value={input} autocapitalize="off" autocomplete="off" spellcheck="false" />
		<div class="row out">
			<AudioButton phrase={{ r: input }} />
			<span class="kn big">{pack.script.toNative(input)}</span>
		</div>
		<p class="tiny muted">{pack.script.typingHint}</p>
	</section>

	{#each pack.script.alphabet ?? [] as group (group.title)}
		<section class="card">
			<h2>{group.title}</h2>
			<div class="grid">
				{#each group.rows as r (r.native)}
					<div class="cell">
						<span class="kn glyph">{r.native}</span>
						<span><strong>{r.roman}</strong><br /><span class="small muted">{r.hint}</span></span>
					</div>
				{/each}
			</div>
		</section>
	{/each}
</div>

<style>
	.out {
		align-items: center;
		min-height: 48px;
	}
	.big {
		font-size: 1.6rem;
		overflow-wrap: anywhere;
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
		gap: 12px;
	}
	.cell {
		display: flex;
		gap: 12px;
		align-items: flex-start;
	}
	.glyph {
		flex: none;
		min-width: 56px;
		font-size: 1.8rem;
		line-height: 1.1;
		color: var(--accent);
	}
</style>
