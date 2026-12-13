<script lang="ts">
	import { resolve } from '$app/paths';
	import { progressFor } from '#lib/core/progress.svelte.ts';
	import { completedStage } from '#lib/core/reading.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const pack = $derived(data.pack);
	const progress = $derived(progressFor(pack.code));
	const lang = $derived(pack.code);

	const allLessons = $derived(pack.units.flatMap((u) => u.lessons.map((l) => ({ unit: u, lesson: l }))));
	const next = $derived(allLessons.find(({ lesson }) => !progress.data.lessons[lesson.id]));
	const dueCount = $derived(progress.due.length);
	const doneCount = $derived(allLessons.filter(({ lesson }) => progress.data.lessons[lesson.id]).length);
</script>

<div class="page stack">
	<header class="top">
		<div>
			<h1>{pack.name} <span class="kn native">{pack.nativeName}</span></h1>
			<p class="small muted">{pack.register}</p>
		</div>
		<div class="stats">
			<div><strong>{progress.streak}</strong><span class="tiny">day streak</span></div>
			<div><strong>{progress.data.xp}</strong><span class="tiny">XP</span></div>
		</div>
	</header>

	{#if next}
		<a class="card cta" href={resolve('/[lang]/lesson/[lesson]', { lang, lesson: next.lesson.id })}>
			<span class="tiny muted">{doneCount ? 'Continue' : 'Start here'} · Unit {pack.units.indexOf(next.unit) + 1}</span>
			<strong>{next.lesson.title}</strong>
			<span class="small muted">{next.unit.title}</span>
			<span class="btn primary">Start lesson</span>
		</a>
	{/if}

	{#if pack.reading}
		{@const read = completedStage(pack, progress.data.lessons) + 1}
		{@const shown = pack.reading.stages.slice(0, read + 1).findLast((s) => s.letters.length) ?? pack.reading.stages[0]}
		<a class="card reading" href={resolve('/[lang]/read', { lang })}>
			<span class="kn glyphs">{shown.letters.slice(0, 4).map((l) => l.glyph).join(' ')}</span>
			<span class="grow">
				<strong>Learn to read {pack.script.name}</strong>
				<span class="small muted">{read}/{pack.reading.stages.length} stages · letters, words, then real signs</span>
			</span>
			<span class="go">›</span>
		</a>
	{/if}

	<div class="quick">
		<a class="card q" href={resolve('/[lang]/review', { lang })}>
			<strong>{dueCount}</strong>
			<span class="small">to review</span>
		</a>
		<a class="card q" href={resolve('/[lang]/practice', { lang })}>
			<strong>∞</strong>
			<span class="small">grammar drills</span>
		</a>
	</div>

	<h2>Course</h2>
	<ol class="units">
		{#each pack.units as u, i (u.id)}
			{@const done = u.lessons.filter((l) => progress.data.lessons[l.id]).length}
			<li>
				<a class="card unit" href={resolve('/[lang]/unit/[unit]', { lang, unit: u.id })}>
					<span class="num" class:complete={done === u.lessons.length}>{i + 1}</span>
					<span class="info">
						<strong>{u.title}</strong>
						<span class="small muted">{u.subtitle}</span>
						<span class="dots">
							{#each u.lessons as l (l.id)}<span class="dot" class:on={progress.data.lessons[l.id]}></span>{/each}
						</span>
					</span>
				</a>
			</li>
		{/each}
	</ol>
</div>

<style>
	.top {
		display: flex;
		justify-content: space-between;
		gap: 12px;
		align-items: flex-start;
	}
	.top h1 {
		margin: 0;
	}
	.native {
		color: var(--accent);
		font-size: 0.8em;
	}
	.top p {
		margin: 4px 0 0;
	}
	.stats {
		display: flex;
		gap: 12px;
		text-align: center;
	}
	.stats div {
		display: flex;
		flex-direction: column;
	}
	.stats strong {
		font-size: 1.2rem;
		color: var(--gold);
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
	.reading {
		display: flex;
		align-items: center;
		gap: 14px;
		text-decoration: none;
		color: inherit;
	}
	.glyphs {
		font-size: 1.6rem;
		color: var(--accent);
		flex: none;
		max-width: 40%;
		overflow: hidden;
		white-space: nowrap;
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
	.quick {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 12px;
	}
	.q {
		display: flex;
		flex-direction: column;
		text-decoration: none;
		color: inherit;
	}
	.q strong {
		font-size: 1.6rem;
		color: var(--accent);
	}
	h2 {
		margin-top: 8px;
	}
	.units {
		list-style: none;
		padding: 0;
		margin: 0;
		display: flex;
		flex-direction: column;
		gap: 10px;
	}
	.unit {
		display: flex;
		gap: 14px;
		align-items: flex-start;
		text-decoration: none;
		color: inherit;
		padding: 14px;
	}
	.num {
		display: grid;
		place-items: center;
		flex: none;
		width: 40px;
		height: 40px;
		border-radius: 50%;
		background: var(--surface-2);
		font-weight: 700;
	}
	.num.complete {
		background: var(--good);
		color: #fff;
	}
	.info {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}
	.dots {
		display: flex;
		gap: 4px;
		margin-top: 4px;
	}
	.dot {
		width: 18px;
		height: 6px;
		border-radius: 3px;
		background: var(--line);
	}
	.dot.on {
		background: var(--good);
	}
</style>
