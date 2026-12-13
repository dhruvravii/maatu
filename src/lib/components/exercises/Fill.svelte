<script lang="ts">
	import { getPack } from '#lib/core/context.ts';
	import { createRng } from '#lib/core/random.ts';
	import { isScriptFirst, settings } from '#lib/core/settings.svelte.ts';
	import CheckBar from './CheckBar.svelte';
	import Options from './Options.svelte';
	import type { ExProps } from './types';

	let { ex, onresult }: ExProps<'fill'> = $props();
	const pack = getPack();
	const options = $derived(createRng().shuffle(ex.options));
	const [before, after] = $derived(ex.text.split('___'));
	let chosen = $state<string | null>(null);
	let done = $state(false);
	const sf = $derived(isScriptFirst(pack.code));
	const fmt = (s: string) => (sf ? pack.script.toNative(s) : pack.script.formatRoman(s, settings.romanStyle));

	function check() {
		done = true;
		const ok = pack.script.strictKey(chosen ?? '') === pack.script.strictKey(ex.answer);
		onresult({ verdict: ok ? 'correct' : 'wrong', answer: { r: ex.text.replace('___', ex.answer), en: ex.en }, given: chosen ?? '' });
	}
</script>

<p class="instr">{ex.instruction ?? 'Fill in the blank'}</p>
<div class="card sentence">
	<p class="roman" class:kn={sf}>
		{fmt(before)}<span class="blank" class:filled={chosen}>{chosen ? fmt(chosen) : ' '}</span>{fmt(after)}
	</p>
	{#if settings.showScript && chosen && !sf}<p class="kn muted">{pack.script.toNative(ex.text.replace('___', chosen))}</p>{/if}
	<p class="muted en">{ex.en}</p>
</div>
<Options {options} target bind:chosen correct={ex.answer} revealed={done} />
{#if !done}<CheckBar disabled={!chosen} onclick={check} />{/if}

<style>
	.instr {
		font-weight: 700;
		font-size: 1.1rem;
	}
	.sentence {
		margin-bottom: 20px;
	}
	.sentence p {
		margin: 0 0 4px;
	}
	.roman {
		font-size: 1.25rem;
		font-weight: 600;
	}
	.blank {
		display: inline-block;
		min-width: 80px;
		margin: 0 4px;
		border-bottom: 2px solid var(--accent);
		text-align: center;
	}
	.filled {
		color: var(--accent);
	}
	.en {
		font-size: 0.95rem;
	}
</style>
