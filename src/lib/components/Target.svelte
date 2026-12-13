<script lang="ts">
	// Inline target-language text: native script (if enabled) over romanization. Tap to hear.
	import { getPack } from '#lib/core/context.ts';
	import { isScriptFirst, settings } from '#lib/core/settings.svelte.ts';
	import { sayPhrase } from '#lib/core/voice.svelte.ts';

	let { r, n, script: showScript }: { r: string; n?: string; script?: boolean } = $props();
	const pack = getPack();
	const native = $derived(n ?? pack.script.toNative(r));
	const roman = $derived(pack.script.formatRoman(r, settings.romanStyle));
	const withScript = $derived(showScript ?? settings.showScript);
</script>

<button type="button" class="t" onclick={() => sayPhrase(pack, { r, n })} title="Tap to hear">
	{#if isScriptFirst(pack.code)}<span class="roman kn">{native}</span><span class="native">{roman}</span>
	{:else}<span class="roman">{roman}</span>{#if withScript}<span class="native kn">{native}</span>{/if}{/if}
</button>

<style>
	.t {
		display: inline-flex;
		flex-direction: column;
		align-items: flex-start;
		vertical-align: middle;
		padding: 1px 8px 2px;
		margin: 1px 0;
		border: none;
		border-radius: 8px;
		background: var(--gold-soft);
		text-align: left;
		line-height: 1.25;
	}
	.roman {
		font-weight: 600;
	}
	.native {
		font-size: 0.8em;
		color: var(--ink-2);
	}
</style>
