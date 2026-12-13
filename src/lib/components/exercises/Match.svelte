<script lang="ts">
	import { getPack } from '#lib/core/context.ts';
	import { createRng } from '#lib/core/random.ts';
	import { isScriptFirst, settings } from '#lib/core/settings.svelte.ts';
	import { sayPhrase } from '#lib/core/voice.svelte.ts';
	import type { ExProps } from './types';

	let { ex, onresult }: ExProps<'match'> = $props();
	const pack = getPack();
	const rng = createRng();
	const left = $derived(rng.shuffle(ex.pairs.map((p, i) => ({ i, p }))));
	const right = $derived(rng.shuffle(ex.pairs.map((p, i) => ({ i, en: p.en }))));
	let selL = $state<number | null>(null);
	let selR = $state<number | null>(null);
	let matched = $state<number[]>([]);
	let wrongFlash = $state<number | null>(null);
	let mistakes = 0;

	function tryPair() {
		if (selL === null || selR === null) return;
		if (selL === selR) {
			matched = [...matched, selL];
			if (matched.length === ex.pairs.length) {
				onresult({ verdict: mistakes === 0 ? 'correct' : mistakes <= 1 ? 'close' : 'wrong', note: mistakes ? `${mistakes} mismatch${mistakes > 1 ? 'es' : ''}` : undefined });
			}
		} else {
			mistakes++;
			wrongFlash = selR;
			setTimeout(() => (wrongFlash = null), 400);
		}
		selL = selR = null;
	}
</script>

<p class="instr">{ex.instruction ?? 'Tap the matching pairs'}</p>
<div class="grid">
	<div class="col">
		{#each left as { i, p } (i)}
			<button
				class="cell"
				class:sel={selL === i}
				class:gone={matched.includes(i)}
				disabled={matched.includes(i)}
				onclick={() => {
					selL = i;
					sayPhrase(pack, p);
					tryPair();
				}}
			>
				{#if isScriptFirst(pack.code)}<span class="roman kn">{pack.script.toNative(p.r)}</span>
				{:else}<span class="roman">{pack.script.formatRoman(p.r, settings.romanStyle)}</span>
					{#if settings.showScript}<span class="kn native">{pack.script.toNative(p.r)}</span>{/if}{/if}
			</button>
		{/each}
	</div>
	<div class="col">
		{#each right as { i, en } (i)}
			<button
				class="cell"
				class:sel={selR === i}
				class:bad={wrongFlash === i}
				class:gone={matched.includes(i)}
				disabled={matched.includes(i)}
				onclick={() => {
					selR = i;
					tryPair();
				}}>{en}</button
			>
		{/each}
	</div>
</div>

<style>
	.instr {
		font-weight: 700;
		font-size: 1.1rem;
	}
	.grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 10px;
		margin-top: 16px;
	}
	.col {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}
	.cell {
		display: flex;
		flex-direction: column;
		justify-content: center;
		min-height: 60px;
		padding: 8px 10px;
		border: 2px solid var(--line);
		border-bottom-width: 4px;
		border-radius: var(--radius);
		background: var(--surface);
		text-align: left;
		font-size: 0.95rem;
		overflow-wrap: anywhere;
	}
	.roman {
		font-weight: 600;
	}
	.native {
		font-size: 0.8rem;
		color: var(--ink-2);
	}
	.sel {
		border-color: var(--accent);
		background: var(--accent-soft);
	}
	.bad {
		border-color: var(--bad);
		animation: shake 0.25s;
	}
	.gone {
		opacity: 0.3;
		border-color: var(--good);
	}
</style>
