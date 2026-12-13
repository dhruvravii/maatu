<script lang="ts">
	// Role-play: other speakers' lines play in turn; on your turns you pick the right line,
	// then say it out loud.
	import { onMount, tick } from 'svelte';
	import { getPack } from '#lib/core/context.ts';
	import { createRng } from '#lib/core/random.ts';
	import { settings } from '#lib/core/settings.svelte.ts';
	import { sayPhrase } from '#lib/core/voice.svelte.ts';
	import PhraseView from '../PhraseView.svelte';
	import CheckBar from './CheckBar.svelte';
	import Options from './Options.svelte';
	import type { ExProps } from './types';

	let { ex, onresult, practice = true }: ExProps<'dialogue'> & { practice?: boolean } = $props();
	const pack = getPack();
	const rng = createRng();
	let shown = $state(0);
	let chosen = $state<string | null>(null);
	let revealedTurn = $state(false);
	let mistakes = $state(0);
	let finished = $state(false);
	let log: HTMLElement;

	const current = $derived(ex.lines[shown]);
	const choices = $derived(current?.you ? rng.shuffle([current.p.r, ...(current.options ?? [])]) : []);

	async function advance() {
		chosen = null;
		revealedTurn = false;
		shown++;
		await tick();
		log?.lastElementChild?.scrollIntoView({ behavior: 'smooth', block: 'end' });
		const next = ex.lines[shown];
		if (!next) {
			finished = true;
			onresult({ verdict: mistakes === 0 ? 'correct' : mistakes === 1 ? 'close' : 'wrong', note: mistakes ? `${mistakes} wrong turn${mistakes > 1 ? 's' : ''}` : undefined });
		} else if (!next.you && settings.autoplay) sayPhrase(pack, next.p);
	}

	function pick() {
		revealedTurn = true;
		if (chosen !== current.p.r) mistakes++;
		sayPhrase(pack, current.p);
	}

	onMount(() => {
		if (!practice) shown = ex.lines.length;
		else if (current && !current.you && settings.autoplay) sayPhrase(pack, current.p);
	});
</script>

<p class="instr">{ex.title}</p>
{#if ex.setting}<p class="small muted">{ex.setting}</p>{/if}

<div class="log" bind:this={log}>
	{#each ex.lines.slice(0, practice ? shown + (current && !current.you ? 1 : 0) : ex.lines.length) as l, i (i)}
		<div class="bubble" class:me={l.you || l.speaker === 'You'}>
			<div class="who tiny">{l.speaker}</div>
			<PhraseView phrase={l.p} size="sm" />
		</div>
	{/each}
	{#if practice && current?.you}
		<div class="bubble me pending">
			<div class="who tiny">You</div>
			{#if revealedTurn}
				<PhraseView phrase={current.p} size="sm" />
				<p class="tiny muted">{chosen === current.p.r ? 'Right — now say it aloud.' : 'Not quite. This is the line — say it aloud.'}</p>
			{:else}
				<p class="small"><em>{current.p.en}</em></p>
			{/if}
		</div>
	{/if}
</div>

{#if practice && !finished}
	{#if current?.you && !revealedTurn}
		<Options options={choices} target bind:chosen correct={current.p.r} revealed={false} />
		<CheckBar disabled={!chosen} onclick={pick} label="Say this" />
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
	.who {
		color: var(--ink-3);
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		margin-bottom: 2px;
	}
</style>
