<script lang="ts">
	// Duolingo-style sentence building from word tiles.
	import { getPack } from '#lib/core/context.ts';
	import { createRng } from '#lib/core/random.ts';
	import { isScriptFirst, settings } from '#lib/core/settings.svelte.ts';
	import CheckBar from './CheckBar.svelte';
	import Prompt from './Prompt.svelte';
	import type { ExProps } from './types';

	let { ex, onresult }: ExProps<'build'> = $props();
	const pack = getPack();
	const clean = (w: string) => w.replace(/[.,!?;:]/g, '');
	const tiles = $derived(
		createRng()
			.shuffle([...ex.q.r.split(/\s+/), ...(ex.extra ?? [])].map(clean))
			.map((text, id) => ({ id, text }))
	);
	let picked = $state<number[]>([]);
	let done = $state(false);

	const answer = $derived(picked.map((i) => tiles.find((t) => t.id === i)!.text).join(' '));

	function check() {
		done = true;
		const key = (s: string) => pack.script.strictKey(s);
		const ok = [ex.q.r, ...(ex.q.alt ?? [])].some((a) => key(a) === key(answer));
		onresult({ verdict: ok ? 'correct' : 'wrong', answer: ex.q, given: answer });
	}
</script>

<Prompt q={ex.q} dir="to-target" instruction={ex.instruction ?? 'Build the sentence'} hint={ex.hint} />

<div class="answer" class:done>
	{#each picked as id (id)}
		{@const t = tiles.find((x) => x.id === id)!}
		<button class="tile" disabled={done} onclick={() => (picked = picked.filter((p) => p !== id))}>
			{#if isScriptFirst(pack.code)}<span class="kn">{pack.script.toNative(t.text)}</span>{:else}{pack.script.formatRoman(t.text, settings.romanStyle)}
				{#if settings.showScript}<span class="kn native">{pack.script.toNative(t.text)}</span>{/if}{/if}
		</button>
	{/each}
</div>

<div class="bank">
	{#each tiles as t (t.id)}
		<button class="tile" class:used={picked.includes(t.id)} disabled={done || picked.includes(t.id)} onclick={() => (picked = [...picked, t.id])}>
			{#if isScriptFirst(pack.code)}<span class="kn">{pack.script.toNative(t.text)}</span>{:else}{pack.script.formatRoman(t.text, settings.romanStyle)}
				{#if settings.showScript}<span class="kn native">{pack.script.toNative(t.text)}</span>{/if}{/if}
		</button>
	{/each}
</div>

{#if !done}<CheckBar disabled={!picked.length} onclick={check} />{/if}

<style>
	.answer {
		display: flex;
		flex-wrap: wrap;
		align-content: flex-start;
		gap: 8px;
		min-height: 112px;
		margin: 20px 0;
		padding: 10px 0;
		border-top: 2px solid var(--line);
		border-bottom: 2px solid var(--line);
		background: repeating-linear-gradient(transparent 0 54px, var(--line) 54px 56px);
	}
	.bank {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 8px;
	}
	.tile {
		display: inline-flex;
		flex-direction: column;
		align-items: center;
		min-height: 46px;
		padding: 6px 12px;
		border: 2px solid var(--line);
		border-bottom-width: 4px;
		border-radius: 12px;
		background: var(--surface);
		font-weight: 600;
		line-height: 1.2;
	}
	.native {
		font-size: 0.8rem;
		font-weight: 400;
		color: var(--ink-2);
	}
	.tile.used {
		visibility: hidden;
	}
</style>
