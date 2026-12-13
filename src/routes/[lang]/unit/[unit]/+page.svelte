<script lang="ts">
	import { resolve } from '$app/paths';
	import GrammarBlocks from '#lib/components/GrammarBlocks.svelte';
	import PhraseView from '#lib/components/PhraseView.svelte';
	import Dialogue from '#lib/components/exercises/Dialogue.svelte';
	import { progressFor } from '#lib/core/progress.svelte.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const { pack } = $derived(data);
	const unit = $derived(data.unit);
	const lang = $derived(pack.code);
	const progress = $derived(progressFor(lang));
	const nextUnit = $derived(pack.units[data.index + 1]);
	const resource = (id: string) => pack.resources.find((r) => r.id === id);
</script>

<div class="page stack">
	<a class="back small" href={resolve('/[lang]', { lang })}>← Course</a>
	<header>
		<span class="chip">Unit {data.index + 1}</span>
		<h1>{unit.title}</h1>
		<p class="muted">{unit.subtitle}</p>
	</header>

	<section class="card stack">
		<h2>Lessons</h2>
		{#each unit.lessons as l, i (l.id)}
			{@const rec = progress.data.lessons[l.id]}
			<a class="lesson" href={resolve('/[lang]/lesson/[lesson]', { lang, lesson: l.id })}>
				<span class="n" class:done={rec}>{rec ? '✓' : i + 1}</span>
				<span class="grow">
					<strong>{l.title}</strong>
					<span class="tiny muted">{l.exercises.length} exercises · {l.vocab.length} words{rec ? ` · best ${Math.round(rec.best * 100)}%` : ''}</span>
				</span>
				<span class="go">›</span>
			</a>
		{/each}
		{#if unit.dialogue}
			<a class="lesson" href={resolve('/[lang]/unit/[unit]/dialogue', { lang, unit: unit.id })}>
				<span class="n talk">💬</span>
				<span class="grow"><strong>Role-play: {unit.dialogue.title}</strong><span class="tiny muted">Take part in the conversation</span></span>
				<span class="go">›</span>
			</a>
		{/if}
		{#if unit.drills?.length}
			<div class="row wrap">
				<span class="tiny muted">Extra practice:</span>
				{#each unit.drills as d (d)}
					<a class="chip" href={resolve('/[lang]/practice/[drill]', { lang, drill: d })}>{pack.drills.find((x) => x.id === d)?.title}</a>
				{/each}
			</div>
		{/if}
	</section>

	<section class="card">
		<h2>Grammar</h2>
		<GrammarBlocks blocks={unit.notes} />
	</section>

	{#if unit.dialogue}
		<section class="card">
			<h2>Model conversation</h2>
			<Dialogue ex={unit.dialogue} onresult={() => {}} practice={false} />
		</section>
	{/if}

	<section class="card stack">
		<h2>Words & phrases</h2>
		{#each unit.lessons.flatMap((l) => l.vocab) as v, i (i)}
			<PhraseView phrase={v} size="sm" />
		{/each}
	</section>

	{#if unit.sources?.length}
		<section class="card">
			<h3>Read more</h3>
			<ul class="small">
				{#each unit.sources as s, i (i)}
					<li><em>{resource(s.resource)?.title}</em> — {s.where}</li>
				{/each}
			</ul>
		</section>
	{/if}

	{#if nextUnit}
		<a class="btn block" href={resolve('/[lang]/unit/[unit]', { lang, unit: nextUnit.id })}>Next: {nextUnit.title} →</a>
	{/if}
</div>

<style>
	.back {
		text-decoration: none;
		color: var(--ink-2);
	}
	header h1 {
		margin-top: 8px;
	}
	.lesson {
		display: flex;
		align-items: center;
		gap: 12px;
		min-height: 56px;
		text-decoration: none;
		color: inherit;
		border-bottom: 1px solid var(--line);
		padding-bottom: 10px;
	}
	.lesson:last-of-type {
		border-bottom: none;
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
	.n.talk {
		background: var(--gold-soft);
	}
	.grow {
		flex: 1;
		display: flex;
		flex-direction: column;
	}
	.go {
		font-size: 1.5rem;
		color: var(--ink-3);
	}
	.wrap {
		flex-wrap: wrap;
	}
	.wrap .chip {
		text-decoration: none;
	}
	ul {
		padding-left: 1.2rem;
		margin: 0;
	}
</style>
