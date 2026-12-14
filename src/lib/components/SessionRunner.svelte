<script lang="ts">
	import { onMount } from 'svelte';
	import { getPack } from '#lib/core/context.ts';
	import { ui } from '#lib/core/ui.svelte.ts';
	import type { SessionItem } from '#lib/core/session.ts';
	import ExerciseView from './exercises/ExerciseView.svelte';
	import type { ExResult } from './exercises/types';
	import PhraseView from './PhraseView.svelte';
	import RichText from './RichText.svelte';

	export interface SessionSummary {
		total: number;
		firstTryCorrect: number;
		missed: SessionItem[];
	}

	let {
		items,
		onclose,
		onfinish,
		ongrade,
		conversationModes = false
	}: {
		items: SessionItem[];
		onclose: () => void;
		onfinish: (s: SessionSummary) => void;
		/** Called once per item on its first attempt (used for spaced repetition). */
		ongrade?: (item: SessionItem, r: ExResult) => void;
		/** Apply the listen-only / answer-from-memory settings to dialogues. */
		conversationModes?: boolean;
	} = $props();

	const pack = getPack();

	// The tab bar hides only while a session is actually on screen (not on the page around it).
	onMount(() => {
		ui.inSession = true;
		return () => {
			ui.inSession = false;
		};
	});
	// A runner instance serves one session; callers re-create it for a new one.
	// Each entry: the item plus whether it's a retry. Wrong answers are queued again at the end, once.
	// svelte-ignore state_referenced_locally
	let queue = $state(items.map((item) => ({ item, retry: false })));
	let idx = $state(0);
	let result = $state<ExResult | null>(null);
	let firstTryCorrect = $state(0);
	let missed = $state<SessionItem[]>([]);
	let finished = $state(false);
	let runKey = $state(0);

	const current = $derived(queue[idx]);
	const progress = $derived(Math.min(1, idx / queue.length));

	function onresult(r: ExResult) {
		result = r;
		if (!current.retry) {
			if (r.verdict !== 'wrong') firstTryCorrect++;
			else missed.push(current.item);
			ongrade?.(current.item, r);
		}
		if (r.verdict === 'wrong' && !current.retry) queue.push({ item: current.item, retry: true });
	}

	function next() {
		result = null;
		if (idx + 1 >= queue.length) {
			finished = true;
			onfinish({ total: items.length, firstTryCorrect, missed });
			return;
		}
		idx++;
		runKey++;
		window.scrollTo({ top: 0 });
	}

	const verdictText = { correct: 'Correct!', close: 'Almost!', wrong: 'Not quite' } as const;
	const praise = ['Shabaash!', 'Chennaagide!', 'Super!', 'Sari!'];
</script>

<div class="runner">
	<header>
		<button class="close" aria-label="End session" onclick={onclose}>✕</button>
		<div class="bar"><div class="fill" style:width="{progress * 100}%"></div></div>
		<span class="count tiny">{Math.min(idx + 1, queue.length)}/{queue.length}</span>
	</header>

	{#if finished}
		<div class="done stack">
			<h1>{firstTryCorrect === items.length ? 'Perfect!' : 'Session complete'}</h1>
			<p class="score">{Math.round((firstTryCorrect / Math.max(1, items.length)) * 100)}% right first time</p>
			{#if missed.length}
				<div class="card stack">
					<h3>Worth another look</h3>
					{#each missed.filter((m) => 'q' in m.ex) as m, i (i)}
						{#if 'q' in m.ex}<PhraseView phrase={m.ex.q} size="sm" />{/if}
					{/each}
				</div>
			{/if}
		</div>
	{:else if current}
		<main class="body">
			{#if current.retry}<div class="chip retry">Second try</div>{/if}
			{#key runKey}
				<ExerciseView ex={current.item.ex} {onresult} {conversationModes} />
			{/key}
		</main>

		{#if result}
			<div class="sheet v-{result.verdict}" role="status">
				<div class="inner">
					<div class="verdict">
						{result.verdict === 'correct' ? praise[idx % praise.length] : verdictText[result.verdict]}
						{#if result.note}<span class="small"> · {result.note}</span>{/if}
					</div>
					{#if result.verdict === 'close' && result.given}
						<p class="small">You wrote “{result.given}”. Watch vowel length and capitals (retroflex).</p>
					{/if}
					{#if result.answer && result.verdict !== 'correct'}
						<div class="answer"><PhraseView phrase={result.answer} /></div>
					{:else if result.answer && current.item.ex.kind !== 'dialogue'}
						<div class="answer compact"><PhraseView phrase={{ ...result.answer, note: undefined }} size="sm" /></div>
					{/if}
					{#if current.item.ex.explain}
						<p class="explain small"><RichText text={current.item.ex.explain} /></p>
					{/if}
					<button class="btn block cont" onclick={next}>Continue</button>
				</div>
			</div>
		{/if}
	{/if}
	{#if finished}
		<div class="endbar"><button class="btn primary block" onclick={onclose}>Done</button></div>
	{/if}
	<span class="sr-only">{pack.name}</span>
</div>

<style>
	.runner {
		max-width: 720px;
		margin: 0 auto;
		padding: calc(8px + var(--safe-top)) 16px calc(200px + var(--safe-bottom));
		min-height: 100dvh;
	}
	header {
		position: sticky;
		top: 0;
		z-index: 10;
		display: flex;
		align-items: center;
		gap: 12px;
		padding: 8px 0 16px;
		background: var(--bg);
	}
	.close {
		width: 40px;
		height: 40px;
		border: none;
		background: none;
		font-size: 1.2rem;
		color: var(--ink-3);
	}
	.bar {
		flex: 1;
		height: 12px;
		border-radius: 999px;
		background: var(--surface-2);
		overflow: hidden;
	}
	.fill {
		height: 100%;
		background: var(--good);
		border-radius: 999px;
		transition: width 0.3s;
	}
	.count {
		color: var(--ink-3);
		min-width: 3em;
		text-align: right;
	}
	.retry {
		margin-bottom: 8px;
	}
	.sheet {
		position: fixed;
		left: 0;
		right: 0;
		bottom: 0;
		z-index: 30;
		padding: 16px 16px calc(16px + var(--safe-bottom));
		border-top: 2px solid;
		max-height: 70dvh;
		overflow-y: auto;
		animation: up 0.18s ease-out;
	}
	@keyframes up {
		from {
			transform: translateY(30%);
			opacity: 0;
		}
	}
	.sheet .inner {
		max-width: 720px;
		margin: 0 auto;
		display: flex;
		flex-direction: column;
		gap: 8px;
	}
	.v-correct {
		background: var(--good-soft);
		border-color: var(--good);
	}
	.v-close {
		background: var(--warn-soft);
		border-color: var(--warn);
	}
	.v-wrong {
		background: var(--bad-soft);
		border-color: var(--bad);
	}
	.verdict {
		font-weight: 800;
		font-size: 1.2rem;
	}
	.v-correct .verdict {
		color: var(--good);
	}
	.v-close .verdict {
		color: var(--warn);
	}
	.v-wrong .verdict {
		color: var(--bad);
	}
	.answer {
		padding: 10px;
		background: var(--surface);
		border-radius: var(--radius-sm);
	}
	.answer.compact {
		background: transparent;
		padding: 0;
	}
	.explain {
		margin: 0;
		color: var(--ink-2);
	}
	.cont {
		margin-top: 4px;
	}
	.done {
		text-align: center;
		padding-top: 32px;
	}
	.done .card {
		text-align: left;
	}
	.score {
		font-size: 1.2rem;
		color: var(--ink-2);
	}
	.endbar {
		position: fixed;
		left: 0;
		right: 0;
		bottom: 0;
		padding: 12px 16px calc(12px + var(--safe-bottom));
		max-width: 720px;
		margin: 0 auto;
	}
</style>
