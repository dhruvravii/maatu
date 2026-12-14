<script lang="ts">
	// Role-play: other speakers' lines play in turn; on your turns you produce your line.
	// Modes: pick the line from choices (default), or say it from memory (`recall`).
	// `listenOnly` hides the other speakers' text so you have to understand them by ear.
	import { onMount, tick } from 'svelte';
	import { getPack } from '#lib/core/context.ts';
	import { createRng } from '#lib/core/random.ts';
	import { settings } from '#lib/core/settings.svelte.ts';
	import { sayPhrase } from '#lib/core/voice.svelte.ts';
	import AudioButton from '../AudioButton.svelte';
	import PhraseView from '../PhraseView.svelte';
	import CheckBar from './CheckBar.svelte';
	import Options from './Options.svelte';
	import type { ExProps } from './types';

	let {
		ex,
		onresult,
		practice = true,
		recall = false,
		listenOnly = false
	}: ExProps<'dialogue'> & { practice?: boolean; recall?: boolean; listenOnly?: boolean } = $props();
	const pack = getPack();
	const rng = createRng();
	let shown = $state(0);
	let chosen = $state<string | null>(null);
	let revealedTurn = $state(false);
	let mistakes = $state(0);
	let finished = $state(false);
	/** Lines whose text the learner has uncovered in listen-only mode. */
	let uncovered = $state<number[]>([]);
	let log: HTMLElement;

	const current = $derived(ex.lines[shown]);
	const choices = $derived(current?.you ? rng.shuffle([current.p.r, ...(current.options ?? [])]) : []);
	const visible = $derived(practice ? shown + (current && !current.you ? 1 : 0) : ex.lines.length);
	const hidden = (i: number) => practice && listenOnly && !ex.lines[i].you && !uncovered.includes(i) && !finished;

	async function advance() {
		chosen = null;
		revealedTurn = false;
		shown++;
		await tick();
		log?.lastElementChild?.scrollIntoView({ behavior: 'smooth', block: 'end' });
		const next = ex.lines[shown];
		if (!next) {
			finished = true;
			onresult({ verdict: mistakes === 0 ? 'correct' : mistakes === 1 ? 'close' : 'wrong', note: mistakes ? `${mistakes} turn${mistakes > 1 ? 's' : ''} to practise again` : undefined });
		} else if (!next.you && (settings.autoplay || listenOnly)) sayPhrase(pack, next.p);
	}

	function pick() {
		revealedTurn = true;
		if (chosen !== current.p.r) mistakes++;
		sayPhrase(pack, current.p);
	}

	function reveal() {
		revealedTurn = true;
		sayPhrase(pack, current.p);
	}

	function grade(ok: boolean) {
		if (!ok) mistakes++;
		advance();
	}

	onMount(() => {
		if (!practice) shown = ex.lines.length;
		else if (current && !current.you && (settings.autoplay || listenOnly)) sayPhrase(pack, current.p);
	});
</script>

<p class="instr">{ex.title}</p>
{#if ex.setting}<p class="small muted">{ex.setting}</p>{/if}

<div class="log" bind:this={log}>
	{#each ex.lines.slice(0, visible) as l, i (i)}
		<div class="bubble" class:me={l.you || l.speaker === 'You'}>
			<div class="who tiny">{l.speaker}</div>
			{#if hidden(i)}
				<div class="row">
					<AudioButton phrase={l.p} size="sm" label="Play again" />
					<button class="linkish" onclick={() => (uncovered = [...uncovered, i])}>show text</button>
				</div>
			{:else}
				<PhraseView phrase={l.p} size="sm" />
			{/if}
		</div>
	{/each}
	{#if practice && current?.you}
		<div class="bubble me pending">
			<div class="who tiny">You</div>
			{#if revealedTurn}
				<PhraseView phrase={current.p} size="sm" />
				{#if !recall}
					<p class="tiny muted">{chosen === current.p.r ? 'Right — now say it aloud.' : 'Not quite. This is the line — say it aloud.'}</p>
				{:else}
					<p class="tiny muted">Did you say something like this?</p>
				{/if}
			{:else if recall}
				<p class="small">Say: <strong>{current.p.en}</strong></p>
				{#if current.p.note}<p class="tiny muted">{current.p.note}</p>{/if}
			{:else}
				<p class="small"><em>{current.p.en}</em></p>
			{/if}
		</div>
	{/if}
</div>

{#if practice && !finished}
	{#if current?.you && !revealedTurn && !recall}
		<Options options={choices} target bind:chosen correct={current.p.r} revealed={false} />
		<CheckBar disabled={!chosen} onclick={pick} label="Say this" />
	{:else if current?.you && recall && !revealedTurn}
		<CheckBar onclick={reveal} label="I’ve said it — show the line" />
	{:else if current?.you && recall && revealedTurn}
		<CheckBar onclick={() => grade(true)} label="Got it">
			{#snippet secondary()}
				<button class="btn block" onclick={() => grade(false)}>Missed it</button>
			{/snippet}
		</CheckBar>
	{:else}
		<CheckBar onclick={advance} label={shown >= ex.lines.length - 1 ? 'Finish' : 'Next'} />
	{/if}
{/if}

<style>
	.instr {
		font-weight: 700;
		font-size: 1.1rem;
		margin-bottom: 2px;
	}
	.log {
		display: flex;
		flex-direction: column;
		gap: 10px;
		margin: 16px 0;
	}
	.bubble {
		max-width: 88%;
		padding: 10px 12px;
		border-radius: 16px 16px 16px 4px;
		background: var(--surface);
		border: 1px solid var(--line);
	}
	.bubble.me {
		align-self: flex-end;
		border-radius: 16px 16px 4px 16px;
		background: var(--accent-soft);
		border-color: transparent;
	}
	.pending {
		border: 2px dashed var(--accent);
	}
	.pending p {
		margin: 0 0 4px;
	}
	.who {
		color: var(--ink-3);
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		margin-bottom: 2px;
	}
	.linkish {
		border: none;
		background: none;
		padding: 0;
		color: var(--ink-3);
		text-decoration: underline dotted;
		font-size: 0.85rem;
	}
</style>
