<script lang="ts">
	// Tappable answer choices. Target-language options show romanization + script.
	import { getPack } from '#lib/core/context.ts';
	import { isScriptFirst, settings } from '#lib/core/settings.svelte.ts';

	let {
		options,
		target,
		chosen = $bindable(),
		correct,
		revealed
	}: { options: string[]; target: boolean; chosen: string | null; correct: string; revealed: boolean } = $props();
	const pack = getPack();
</script>

<div class="opts">
	{#each options as o, i (o + i)}
		<button
			type="button"
			class="opt"
			class:chosen={chosen === o}
			class:right={revealed && o === correct}
			class:wrong={revealed && chosen === o && o !== correct}
			disabled={revealed}
			onclick={() => (chosen = o)}
		>
			<span class="num">{i + 1}</span>
			<span class="txt">
				{#if target && isScriptFirst(pack.code)}
					<span class="roman kn">{pack.script.toNative(o)}</span>
					{#if revealed}<span class="native">{pack.script.formatRoman(o, settings.romanStyle)}</span>{/if}
				{:else if target}
					<span class="roman">{pack.script.formatRoman(o, settings.romanStyle)}</span>
					{#if settings.showScript}<span class="kn native">{pack.script.toNative(o)}</span>{/if}
				{:else}{o}{/if}
			</span>
		</button>
	{/each}
</div>

<style>
	.opts {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}
	.opt {
		display: flex;
		align-items: center;
		gap: 12px;
		min-height: 56px;
		padding: 10px 14px;
		border: 2px solid var(--line);
		border-bottom-width: 4px;
		border-radius: var(--radius);
		background: var(--surface);
		text-align: left;
	}
	.opt:disabled {
		cursor: default;
	}
	.num {
		display: grid;
		place-items: center;
		flex: none;
		width: 26px;
		height: 26px;
		border-radius: 6px;
		border: 1px solid var(--line);
		font-size: 0.8rem;
		color: var(--ink-3);
	}
	.txt {
		display: flex;
		flex-direction: column;
	}
	.roman {
		font-weight: 600;
	}
	.native {
		font-size: 0.9rem;
		color: var(--ink-2);
	}
	.chosen {
		border-color: var(--accent);
		background: var(--accent-soft);
	}
	.right {
		border-color: var(--good);
		background: var(--good-soft);
	}
	.wrong {
		border-color: var(--bad);
		background: var(--bad-soft);
		animation: shake 0.25s;
	}
</style>
