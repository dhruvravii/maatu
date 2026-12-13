<script lang="ts">
	// A full phrase: script, romanization, English, plus optional formal form and literal gloss.
	import { getPack } from '#lib/core/context.ts';
	import { isScriptFirst, settings } from '#lib/core/settings.svelte.ts';
	import type { Phrase } from '#lib/core/types.ts';
	import AudioButton from './AudioButton.svelte';

	let {
		phrase,
		size = 'md',
		hideEnglish = false,
		hideTarget = false
	}: { phrase: Phrase; size?: 'sm' | 'md' | 'lg'; hideEnglish?: boolean; hideTarget?: boolean } = $props();
	const pack = getPack();
	let showLit = $state(false);
	let showRoman = $state(false);
	const sf = $derived(isScriptFirst(pack.code));
	const native = $derived(phrase.n ?? pack.script.toNative(phrase.r));
</script>

<div class="phrase {size}">
	{#if !hideTarget}
		<div class="row top">
			<AudioButton {phrase} size={size === 'lg' ? 'md' : 'sm'} />
			<div class="texts">
				{#if sf}
					<div class="roman kn">{native}</div>
					{#if showRoman}<div class="native">{pack.script.formatRoman(phrase.r, settings.romanStyle)}</div>
					{:else}<button class="linkish" onclick={() => (showRoman = true)}>show romanization</button>{/if}
				{:else}
					<div class="roman">{pack.script.formatRoman(phrase.r, settings.romanStyle)}</div>
					{#if settings.showScript}<div class="native kn">{native}</div>{/if}
				{/if}
			</div>
			{#if size === 'lg'}<AudioButton {phrase} size="sm" slow />{/if}
		</div>
	{/if}
	{#if !hideEnglish}
		<div class="en">{phrase.en}</div>
	{/if}
	{#if !hideTarget && (phrase.formal || phrase.lit || phrase.note)}
		<div class="extras">
			{#if phrase.formal && phrase.formal !== phrase.r && settings.showFormal}
				<div class="formal"><span class="chip">formal</span> {pack.script.formatRoman(phrase.formal, settings.romanStyle)}
					{#if settings.showScript}<span class="kn muted">· {pack.script.toNative(phrase.formal)}</span>{/if}</div>
			{/if}
			{#if phrase.lit}
				{#if showLit}<div class="lit">“{phrase.lit}”</div>
				{:else}<button class="linkish" onclick={() => (showLit = true)}>literally…</button>{/if}
			{/if}
			{#if phrase.note}<div class="note">{phrase.note}</div>{/if}
		</div>
	{/if}
</div>

<style>
	.phrase {
		display: flex;
		flex-direction: column;
		gap: 4px;
		min-width: 0;
	}
	.top {
		align-items: flex-start;
	}
	.texts {
		flex: 1;
		min-width: 0;
	}
	.roman {
		font-weight: 600;
		overflow-wrap: anywhere;
	}
	.native {
		color: var(--ink-2);
	}
	.en {
		color: var(--ink-2);
	}
	.top + .en {
		padding-left: 40px;
	}
	.sm .top + .en,
	.sm .extras {
		padding-left: 40px;
	}
	.md .top + .en,
	.md .extras {
		padding-left: 40px;
	}
	.lg .roman {
		font-size: 1.45rem;
	}
	.lg .native {
		font-size: 1.25rem;
	}
	.lg .en {
		font-size: 1.05rem;
		padding-left: 48px;
	}
	.lg .extras {
		padding-left: 48px;
	}
	.extras {
		display: flex;
		flex-direction: column;
		gap: 2px;
		font-size: 0.85rem;
		color: var(--ink-3);
	}
	.lit {
		font-style: italic;
	}
	.linkish {
		align-self: flex-start;
		border: none;
		background: none;
		padding: 0;
		color: var(--ink-3);
		text-decoration: underline dotted;
		font-size: 0.85rem;
	}
</style>
