<script lang="ts">
	// Single-letter recognition, both directions: glyph → sound and sound → glyph.
	import { onMount } from 'svelte';
	import { getPack } from '#lib/core/context.ts';
	import { createRng } from '#lib/core/random.ts';
	import { settings } from '#lib/core/settings.svelte.ts';
	import { sayPhrase } from '#lib/core/voice.svelte.ts';
	import AudioButton from '../AudioButton.svelte';
	import CheckBar from './CheckBar.svelte';
	import type { ExProps } from './types';

	let { ex, onresult }: ExProps<'letter'> = $props();
	const pack = getPack();
	const toSound = $derived(ex.dir === 'to-sound');
	const correct = $derived(toSound ? ex.roman : ex.glyph);
	const options = $derived(createRng().shuffle([correct, ...ex.distractors]));
	const sound = $derived({ r: ex.roman, n: ex.glyph });
	let chosen = $state<string | null>(null);
	let done = $state(false);

	onMount(() => {
		if (!toSound && settings.autoplay) sayPhrase(pack, sound);
	});

	function check() {
		done = true;
		onresult({ verdict: chosen === correct ? 'correct' : 'wrong', answer: { r: ex.roman, n: ex.glyph, en: ex.explain ?? '' } });
	}
</script>

<p class="instr">{toSound ? 'What sound is this letter?' : 'Which letter makes this sound?'}</p>
{#if toSound}
	<div class="glyph kn">{ex.glyph}</div>
{:else}
	<div class="row center">
		<AudioButton phrase={sound} size="lg" />
		<span class="sound">{pack.script.formatRoman(ex.roman, settings.romanStyle)}</span>
	</div>
{/if}

<div class="grid" class:glyphs={!toSound}>
	{#each options as o, i (o + i)}
		<button
			class="opt"
			class:chosen={chosen === o}
			class:right={done && o === correct}
			class:wrong={done && chosen === o && o !== correct}
			disabled={done}
			onclick={() => {
				chosen = o;
				if (!toSound) sayPhrase(pack, { r: ex.roman, n: o });
			}}
		>
			{#if toSound}{pack.script.formatRoman(o, settings.romanStyle)}{:else}<span class="kn">{o}</span>{/if}
		</button>
	{/each}
</div>
{#if !done}<CheckBar disabled={!chosen} onclick={check} />{/if}

<style>
	.instr {
		font-weight: 700;
		font-size: 1.1rem;
	}
	.glyph {
		font-size: 5.5rem;
		line-height: 1.2;
		text-align: center;
		margin: 8px 0 20px;
	}
	.center {
		justify-content: center;
		gap: 16px;
		margin: 12px 0 24px;
	}
	.sound {
		font-size: 1.8rem;
		font-weight: 700;
	}
	.grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 10px;
	}
	.opt {
		min-height: 64px;
		border: 2px solid var(--line);
		border-bottom-width: 4px;
		border-radius: var(--radius);
		background: var(--surface);
		font-size: 1.3rem;
		font-weight: 600;
	}
	.glyphs .opt {
		min-height: 88px;
		font-size: 2.6rem;
		font-weight: 400;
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
