<script lang="ts">
	import { onMount } from 'svelte';
	import { gradeTarget } from '#lib/core/answer.ts';
	import { getPack } from '#lib/core/context.ts';
	import { createRng } from '#lib/core/random.ts';
	import { checkVoice, sayPhrase } from '#lib/core/voice.svelte.ts';
	import AudioButton from '../AudioButton.svelte';
	import PhraseView from '../PhraseView.svelte';
	import CheckBar from './CheckBar.svelte';
	import Options from './Options.svelte';
	import type { ExProps } from './types';

	let { ex, onresult }: ExProps<'listen'> = $props();
	const pack = getPack();
	const transcribe = $derived(ex.mode === 'transcribe');
	const options = $derived(createRng().shuffle([ex.q.en, ...(ex.distractors ?? [])]));
	// Without any usable voice, a listening task degrades into a reading task rather than a dead end.
	const noVoice = checkVoice(pack) === 'none';
	let chosen = $state<string | null>(null);
	let value = $state('');
	let done = $state(false);

	onMount(() => sayPhrase(pack, ex.q));

	function check() {
		done = true;
		const verdict = transcribe
			? gradeTarget(pack.script, value, [ex.q.r, ...(ex.q.alt ?? [])])
			: chosen === ex.q.en
				? 'correct'
				: 'wrong';
		onresult({ verdict, answer: ex.q, given: transcribe ? value : (chosen ?? '') });
	}
</script>

<p class="instr">{ex.instruction ?? (transcribe ? 'Type what you hear' : 'What did you hear?')}</p>
<div class="players">
	<AudioButton phrase={ex.q} size="lg" />
	<AudioButton phrase={ex.q} size="md" slow />
</div>
{#if noVoice}
	<div class="card novoice"><p class="tiny muted">No voice available on this device — read it instead:</p><PhraseView phrase={ex.q} hideEnglish /></div>
{/if}
{#if transcribe}
	<form
		onsubmit={(e) => {
			e.preventDefault();
			if (value.trim()) check();
		}}
	>
		<input class="text-input" bind:value disabled={done} autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Romanized…" {...{ autocorrect: 'off' }} />
		<p class="tiny muted">{pack.script.typingHint}</p>
	</form>
{:else}
	<Options {options} target={false} bind:chosen correct={ex.q.en} revealed={done} />
{/if}
{#if !done}<CheckBar disabled={transcribe ? !value.trim() : !chosen} onclick={check} />{/if}

<style>
	.instr {
		font-weight: 700;
		font-size: 1.1rem;
	}
	.players {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 16px;
		margin: 16px 0 24px;
	}
	.novoice {
		margin-bottom: 16px;
	}
</style>
