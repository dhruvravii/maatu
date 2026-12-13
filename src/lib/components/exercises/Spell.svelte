<script lang="ts">
	// Build the native spelling from letter tiles (aksharas).
	import { onMount } from 'svelte';
	import { getPack } from '#lib/core/context.ts';
	import { createRng } from '#lib/core/random.ts';
	import { graphemes, nativeOf } from '#lib/core/reading.ts';
	import { settings } from '#lib/core/settings.svelte.ts';
	import { sayPhrase } from '#lib/core/voice.svelte.ts';
	import AudioButton from '../AudioButton.svelte';
	import CheckBar from './CheckBar.svelte';
	import type { ExProps } from './types';

	let { ex, onresult }: ExProps<'spell'> = $props();
	const pack = getPack();
	const native = $derived(nativeOf(pack, ex.q));
	const tiles = $derived(
		createRng()
			.shuffle([...graphemes(native.replace(/\s+/g, ''), pack.speechLang), ...(ex.extra ?? [])])
			.map((text, id) => ({ id, text }))
	);
	let picked = $state<number[]>([]);
	let done = $state(false);
	const answer = $derived(picked.map((i) => tiles.find((t) => t.id === i)!.text).join(''));

	onMount(() => {
		if (settings.autoplay) sayPhrase(pack, ex.q);
	});

	function check() {
		done = true;
		onresult({ verdict: answer === native.replace(/\s+/g, '') ? 'correct' : 'wrong', answer: ex.q, given: answer });
	}
</script>

<p class="instr">Spell it in {pack.script.name} script</p>
<div class="row">
	<AudioButton phrase={ex.q} />
	<div>
		<div class="roman">{pack.script.formatRoman(ex.q.r, settings.romanStyle)}</div>
		<div class="muted">{ex.q.en}</div>
	</div>
</div>

<div class="answer kn">
	{#each picked as id (id)}
		<button class="tile" disabled={done} onclick={() => (picked = picked.filter((p) => p !== id))}>{tiles.find((t) => t.id === id)!.text}</button>
	{/each}
</div>
<div class="bank kn">
	{#each tiles as t (t.id)}
		<button class="tile" class:used={picked.includes(t.id)} disabled={done || picked.includes(t.id)} onclick={() => (picked = [...picked, t.id])}>{t.text}</button>
	{/each}
</div>
{#if !done}<CheckBar disabled={!picked.length} onclick={check} />{/if}

<style>
	.instr {
		font-weight: 700;
		font-size: 1.1rem;
	}
	.roman {
		font-weight: 700;
		font-size: 1.2rem;
	}
	.answer {
		display: flex;
		flex-wrap: wrap;
		gap: 4px;
		min-height: 76px;
		margin: 20px 0;
		padding: 8px;
		border-bottom: 2px solid var(--line);
	}
	.bank {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 8px;
	}
	.tile {
		min-width: 56px;
		min-height: 56px;
		padding: 4px 10px;
		border: 2px solid var(--line);
		border-bottom-width: 4px;
		border-radius: 12px;
		background: var(--surface);
		font-size: 1.7rem;
	}
	.tile.used {
		visibility: hidden;
	}
</style>
