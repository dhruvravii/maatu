<script lang="ts">
	import { createRng } from '#lib/core/random.ts';
	import CheckBar from './CheckBar.svelte';
	import Options from './Options.svelte';
	import Prompt from './Prompt.svelte';
	import type { ExProps } from './types';

	let { ex, onresult }: ExProps<'mcq'> = $props();
	const correct = $derived(ex.dir === 'to-en' ? ex.q.en : ex.q.r);
	const options = $derived(createRng().shuffle([correct, ...ex.distractors]));
	let chosen = $state<string | null>(null);
	let revealed = $state(false);

	function check() {
		revealed = true;
		onresult({ verdict: chosen === correct ? 'correct' : 'wrong', answer: ex.q, given: chosen ?? '' });
	}
</script>

<Prompt q={ex.q} dir={ex.dir} instruction={ex.instruction ?? (ex.dir === 'to-en' ? undefined : 'Choose the right translation')} hint={ex.hint} />
<div class="space"></div>
<Options {options} target={ex.dir === 'to-target'} bind:chosen {correct} {revealed} />
{#if !revealed}<CheckBar disabled={!chosen} onclick={check} />{/if}

<style>
	.space {
		height: 20px;
	}
</style>
