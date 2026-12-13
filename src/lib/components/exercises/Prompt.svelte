<script lang="ts">
	import { onMount } from 'svelte';
	import { getPack } from '#lib/core/context.ts';
	import { settings } from '#lib/core/settings.svelte.ts';
	import { sayPhrase } from '#lib/core/voice.svelte.ts';
	import type { Direction, Phrase } from '#lib/core/types.ts';
	import PhraseView from '../PhraseView.svelte';

	let { q, dir, instruction, hint }: { q: Phrase; dir: Direction; instruction?: string; hint?: string } = $props();
	const pack = getPack();

	onMount(() => {
		if (dir === 'to-en' && settings.autoplay) sayPhrase(pack, q);
	});
</script>

<p class="instr">{instruction ?? (dir === 'to-en' ? 'What does this mean?' : `Say it in ${pack.name}`)}</p>
{#if dir === 'to-en'}
	<div class="card"><PhraseView phrase={{ ...q, note: undefined }} size="lg" hideEnglish /></div>
{:else}
	<div class="english">{q.en}</div>
{/if}
{#if hint}<div class="chip hint">{hint}</div>{/if}

<style>
	.instr {
		font-weight: 700;
		font-size: 1.1rem;
		margin-bottom: 12px;
	}
	.english {
		font-size: 1.4rem;
		font-weight: 600;
		line-height: 1.3;
	}
	.hint {
		margin-top: 8px;
	}
</style>
