<script lang="ts">
	import AudioButton from '#lib/components/AudioButton.svelte';
	import { settings } from '#lib/core/settings.svelte.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const pack = $derived(data.pack);
	let providerId = $state('');
	let lemmaId = $state('');
	let filter = $state('');

	const provider = $derived(pack.paradigms.find((p) => p.id === providerId) ?? pack.paradigms[0]);
	const lemmas = $derived(
		provider.lemmas.filter((l) => !filter || `${l.label} ${l.en}`.toLowerCase().includes(filter.toLowerCase()))
	);
	const lemma = $derived(provider.lemmas.find((l) => l.id === lemmaId) ?? provider.lemmas[0]);
	const table = $derived(provider.build(lemma.id));
	const fmt = (r: string) => pack.script.formatRoman(r, settings.romanStyle);
</script>

<div class="page stack">
	<h1>Grammar reference</h1>
	<div class="tabs" role="tablist">
		{#each pack.paradigms as p (p.id)}
			<button role="tab" aria-selected={p.id === provider.id} class:on={p.id === provider.id} onclick={() => { providerId = p.id; lemmaId = ''; filter = ''; }}>{p.title}</button>
		{/each}
	</div>
	<p class="small muted">{provider.description}</p>

	{#if provider.lemmas.length > 6}
		<input class="text-input" placeholder="Search…" bind:value={filter} autocapitalize="off" autocomplete="off" />
	{/if}
	<div class="lemmas">
		{#each lemmas as l (l.id)}
			<button class="lemma" class:on={l.id === lemma.id} onclick={() => (lemmaId = l.id)}>
				<strong>{fmt(l.label)}</strong>{#if l.en}<span class="tiny muted">{l.en}</span>{/if}
			</button>
		{/each}
	</div>

	<div class="card">
		<h2>{fmt(table.title)} {#if settings.showScript && provider.id !== 'numbers'}<span class="kn muted">{pack.script.toNative(table.title)}</span>{/if}</h2>
		{#if table.subtitle}<p class="small muted">{table.subtitle}</p>{/if}
		<label class="row small"><input type="checkbox" bind:checked={settings.showFormal} /> Show formal / written forms</label>
	</div>

	{#each table.sections as s (s.title)}
		<section class="card">
			<h3>{s.title}</h3>
			{#if s.note}<p class="small muted">{s.note}</p>{/if}
			<div class="rows">
				{#each s.rows as row, i (i)}
					<div class="r">
						<div class="label tiny muted">{row.label}</div>
						<div class="form">
							<AudioButton phrase={row.form} size="sm" />
							<div>
								<div class="roman">{fmt(row.form.r)}</div>
								{#if settings.showScript}<div class="kn small muted">{pack.script.toNative(row.form.r)}</div>{/if}
								{#if settings.showFormal && row.form.formal}<div class="tiny formal">formal: {fmt(row.form.formal)}</div>{/if}
								<div class="tiny muted">{row.form.en}</div>
							</div>
						</div>
					</div>
				{/each}
			</div>
		</section>
	{/each}
</div>

<style>
	.tabs {
		display: flex;
		gap: 6px;
		overflow-x: auto;
		padding-bottom: 2px;
	}
	.tabs button {
		flex: none;
		min-height: 40px;
		padding: 0 14px;
		border-radius: 999px;
		border: 1px solid var(--line);
		background: var(--surface);
		font-weight: 600;
	}
	.tabs .on {
		background: var(--ink);
		color: var(--bg);
	}
	.lemmas {
		display: flex;
		gap: 6px;
		overflow-x: auto;
		padding-bottom: 6px;
		-webkit-overflow-scrolling: touch;
	}
	.lemma {
		flex: none;
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		min-height: 52px;
		padding: 6px 12px;
		border-radius: var(--radius-sm);
		border: 1px solid var(--line);
		background: var(--surface);
	}
	.lemma.on {
		border-color: var(--accent);
		background: var(--accent-soft);
	}
	.card h2 {
		margin: 0;
	}
	.rows {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
		gap: 10px 16px;
	}
	.r {
		padding: 6px 0;
		border-bottom: 1px solid var(--line);
	}
	.form {
		display: flex;
		gap: 8px;
		align-items: flex-start;
	}
	.roman {
		font-weight: 600;
	}
	.formal {
		color: var(--ink-3);
	}
</style>
