<script lang="ts">
	// Reading practice: the prompt is native script only — no romanization to lean on.
	import { gradeTarget } from '#lib/core/answer.ts';
	import { getPack } from '#lib/core/context.ts';
	import { createRng } from '#lib/core/random.ts';
	import { nativeOf } from '#lib/core/reading.ts';
	import { settings } from '#lib/core/settings.svelte.ts';
	import { sayPhrase } from '#lib/core/voice.svelte.ts';
	import CheckBar from './CheckBar.svelte';
	import Options from './Options.svelte';
	import type { ExProps } from './types';

	let { ex, onresult }: ExProps<'read'> = $props();
	const pack = getPack();
	const written = $derived(!!ex.written && !!ex.q.formal);
	const text = $derived(nativeOf(pack, ex.q, written));
	const target = $derived(written ? ex.q.formal! : ex.q.r);
	const options = $derived(createRng().shuffle([ex.q.en, ...(ex.distractors ?? [])]));
	let chosen = $state<string | null>(null);
	let value = $state('');
	let done = $state(false);
	let peeked = $state(false);

	function check() {
		done = true;
		const verdict =
			ex.mode === 'meaning'
				? chosen === ex.q.en
					? 'correct'
					: 'wrong'
				: gradeTarget(pack.script, value, [target, ...(written ? [] : (ex.q.alt ?? []))]);
		sayPhrase(pack, { r: target });
		onresult({
			verdict: peeked && verdict === 'correct' ? 'close' : verdict,
			answer: {
				r: target,
				en: ex.q.en,
				note: written ? `In speech: ${pack.script.formatRoman(ex.q.r, settings.romanStyle)}` : undefined
			},
			given: ex.mode === 'meaning' ? (chosen ?? '') : value,
			note: peeked ? 'used the audio hint' : undefined
		});
	}
</script>

<p class="instr">
	{ex.instruction ?? (ex.mode === 'meaning' ? 'Read it — what does it mean?' : 'Read it — type how it sounds')}
	{#if written}<span class="chip">written Tamil</span>{/if}
</p>
<div class="card text kn">{text}</div>
{#if !done}
	<button class="hint" onclick={() => { peeked = true; sayPhrase(pack, { r: target }); }}>🔈 Hear it (hint)</button>
{/if}

{#if ex.mode === 'meaning'}
	<Options {options} target={false} bind:chosen correct={ex.q.en} revealed={done} />
{:else}
	<form
		onsubmit={(e) => {
			e.preventDefault();
			if (value.trim()) check();
		}}
	>
		<input class="text-input" bind:value disabled={done} autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type it in English letters…" {...{ autocorrect: 'off' }} />
		<p class="tiny muted">{pack.script.typingHint}</p>
	</form>
{/if}
{#if !done}<CheckBar disabled={ex.mode === 'meaning' ? !chosen : !value.trim()} onclick={check} />{/if}

<style>
	.instr {
		font-weight: 700;
		font-size: 1.1rem;
		display: flex;
		gap: 8px;
		align-items: center;
		flex-wrap: wrap;
	}
	.text {
		font-size: 2.2rem;
		line-height: 1.5;
		text-align: center;
		margin-bottom: 8px;
		overflow-wrap: anywhere;
	}
	.hint {
		display: block;
		margin: 0 auto 20px;
		border: none;
		background: none;
		color: var(--ink-3);
		font-size: 0.85rem;
		text-decoration: underline dotted;
	}
</style>
