<script lang="ts">
	// Grammar manipulation: take a sentence and change tense/person/polarity.
	import { gradeTarget } from '#lib/core/answer.ts';
	import { getPack } from '#lib/core/context.ts';
	import { createRng } from '#lib/core/random.ts';
	import PhraseView from '../PhraseView.svelte';
	import CheckBar from './CheckBar.svelte';
	import Options from './Options.svelte';
	import type { ExProps } from './types';

	let { ex, onresult }: ExProps<'transform'> = $props();
	const pack = getPack();
	const choices = $derived(ex.distractors?.length ? createRng().shuffle([ex.to.r, ...ex.distractors]) : null);
	let chosen = $state<string | null>(null);
	let value = $state('');
	let done = $state(false);

	function check() {
		done = true;
		const given = choices ? (chosen ?? '') : value;
		onresult({ verdict: gradeTarget(pack.script, given, [ex.to.r, ...(ex.to.alt ?? [])]), answer: ex.to, given });
	}
</script>

<p class="instr">{ex.task}</p>
<div class="card from"><PhraseView phrase={{ ...ex.from, formal: undefined, note: undefined }} /></div>
<div class="arrow" aria-hidden="true">↓</div>
{#if choices}
	<Options options={choices} target bind:chosen correct={ex.to.r} revealed={done} />
{:else}
	<form
		onsubmit={(e) => {
			e.preventDefault();
			if (value.trim()) check();
		}}
	>
		<input class="text-input" bind:value disabled={done} autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type the new sentence…" {...{ autocorrect: 'off' }} />
		<p class="tiny muted">{pack.script.typingHint}</p>
	</form>
{/if}
{#if !done}<CheckBar disabled={choices ? !chosen : !value.trim()} onclick={check} />{/if}

<style>
	.instr {
		font-weight: 700;
		font-size: 1.1rem;
	}
	.arrow {
		text-align: center;
		font-size: 1.4rem;
		color: var(--ink-3);
		margin: 6px 0;
	}
</style>
