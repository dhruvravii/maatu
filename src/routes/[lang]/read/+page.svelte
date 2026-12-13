<script lang="ts">
	import { resolve } from '$app/paths';
	import AudioButton from '#lib/components/AudioButton.svelte';
	import GrammarBlocks from '#lib/components/GrammarBlocks.svelte';
	import { progressFor } from '#lib/core/progress.svelte.ts';
	import { completedStage, readingLessonId } from '#lib/core/reading.ts';
	import { settings } from '#lib/core/settings.svelte.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const pack = $derived(data.pack);
	const lang = $derived(pack.code);
	const progress = $derived(progressFor(lang));
	const done = $derived(completedStage(pack, progress.data.lessons));
	let open = $state<string | null>(null);
	const nextStage = $derived(data.reading.stages[done + 1]);
</script>

<div class="page stack">
	<a class="back small" href={resolve('/[lang]', { lang })}>← {pack.name}</a>
	<header>
		<h1>Learn to read {pack.script.name}</h1>
		<p class="muted">{done + 1}/{data.reading.stages.length} stages done</p>
	</header>

	{#if nextStage}
		<a class="card cta" href={resolve('/[lang]/read/[stage]', { lang, stage: nextStage.id })}>
			<span class="tiny muted">{done < 0 ? 'Start here' : 'Next'} · Stage {done + 2}</span>
			<strong>{nextStage.title}</strong>
			<span class="small muted">{nextStage.subtitle}</span>
			<span class="btn primary">Practise</span>
		</a>
	{/if}

	<details class="card">
		<summary><strong>How this works</strong></summary>
		<GrammarBlocks blocks={data.reading.intro} />
	</details>

	<label class="card row toggle">
		<input type="checkbox" bind:checked={settings.scriptFirst[lang]} />
		<span>
			<strong>Script first everywhere</strong><br />
			<span class="small muted">Show {pack.script.name} script instead of romanization in all lessons (tap to reveal). Turn on once you can read most letters.</span>
		</span>
	</label>

	<ol class="stages">
		{#each data.reading.stages as s, i (s.id)}
			{@const rec = progress.data.lessons[readingLessonId(s.id)]}
			<li class="card">
				<button class="head" onclick={() => (open = open === s.id ? null : s.id)} aria-expanded={open === s.id}>
					<span class="n" class:done={rec}>{rec ? '✓' : i + 1}</span>
					<span class="grow">
						<strong>{s.title}</strong>
						<span class="small muted">{s.subtitle}</span>
						<span class="kn letters">{s.letters.map((l) => l.glyph).join(' ')}</span>
					</span>
					<span class="go">{open === s.id ? '–' : '+'}</span>
				</button>
				{#if open === s.id}
					<div class="body stack">
						<GrammarBlocks blocks={s.notes} />
						<div class="chart">
							{#each s.letters as l (l.glyph)}
								<div class="cell">
									<span class="kn glyph">{l.glyph}</span>
									<span class="row"><AudioButton phrase={{ r: l.roman, n: l.glyph }} size="sm" /><strong>{pack.script.formatRoman(l.roman, settings.romanStyle)}</strong></span>
									<span class="tiny muted">{l.hint}</span>
								</div>
							{/each}
						</div>
						<a class="btn primary block" href={resolve('/[lang]/read/[stage]', { lang, stage: s.id })}>{rec ? 'Practise again' : 'Practise this stage'}</a>
					</div>
				{/if}
			</li>
		{/each}
	</ol>
</div>

<style>
	.back {
		text-decoration: none;
		color: var(--ink-2);
	}
	header p {
		margin: 0;
	}
	.cta {
		display: flex;
		flex-direction: column;
		gap: 4px;
		text-decoration: none;
		color: inherit;
		border: 2px solid var(--accent);
	}
	.cta strong {
		font-size: 1.25rem;
	}
	.cta .btn {
		margin-top: 8px;
	}
	summary {
		cursor: pointer;
		min-height: 32px;
	}
	details[open] summary {
		margin-bottom: 12px;
	}
	.toggle {
		align-items: flex-start;
		gap: 12px;
	}
	.toggle input {
		width: 22px;
		height: 22px;
		flex: none;
		accent-color: var(--accent);
		margin-top: 2px;
	}
	.stages {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 10px;
	}
	.head {
		display: flex;
		gap: 12px;
		width: 100%;
		border: none;
		background: none;
		padding: 0;
		text-align: left;
	}
	.n {
		display: grid;
		place-items: center;
		flex: none;
		width: 36px;
		height: 36px;
		border-radius: 50%;
		background: var(--accent-soft);
		color: var(--accent);
		font-weight: 700;
	}
	.n.done {
		background: var(--good);
		color: #fff;
	}
	.grow {
		flex: 1;
		display: flex;
		flex-direction: column;
		gap: 2px;
		min-width: 0;
	}
	.letters {
		font-size: 1.1rem;
		letter-spacing: 0.1em;
		overflow-wrap: anywhere;
	}
	.go {
		font-size: 1.4rem;
		color: var(--ink-3);
	}
	.body {
		margin-top: 16px;
	}
	.chart {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
		gap: 10px;
	}
	.cell {
		display: flex;
		flex-direction: column;
		gap: 4px;
		padding: 10px;
		border-radius: var(--radius-sm);
		background: var(--surface-2);
	}
	.glyph {
		font-size: 2.4rem;
		line-height: 1.2;
		color: var(--accent);
	}
</style>
