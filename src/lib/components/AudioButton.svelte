<script lang="ts">
	import { getPack } from '#lib/core/context.ts';
	import { sayPhrase } from '#lib/core/voice.svelte.ts';
	import type { Phrase } from '#lib/core/types.ts';

	let {
		phrase,
		size = 'md',
		slow = false,
		label = 'Play audio'
	}: { phrase: Pick<Phrase, 'r' | 'n' | 'audio'>; size?: 'sm' | 'md' | 'lg'; slow?: boolean; label?: string } = $props();
	const pack = getPack();
</script>

<button
	type="button"
	class="audio {size}"
	class:slow
	aria-label={slow ? `${label} slowly` : label}
	onclick={(e) => {
		e.stopPropagation();
		sayPhrase(pack, phrase, slow);
	}}
>
	{#if slow}
		<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" /><text x="15" y="16" font-size="8" fill="currentColor" font-weight="700">½</text></svg>
	{:else}
		<svg viewBox="0 0 24 24" aria-hidden="true"
			><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" /><path
				d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"
				stroke="currentColor"
				stroke-width="1.8"
				fill="none"
				stroke-linecap="round"
			/></svg
		>
	{/if}
</button>

<style>
	.audio {
		display: inline-grid;
		place-items: center;
		flex: none;
		border-radius: 50%;
		border: none;
		background: var(--accent-soft);
		color: var(--accent);
	}
	.audio.slow {
		background: var(--surface-2);
		color: var(--ink-2);
	}
	.sm {
		width: 32px;
		height: 32px;
	}
	.sm svg {
		width: 18px;
	}
	.md {
		width: 40px;
		height: 40px;
	}
	.md svg {
		width: 22px;
	}
	.lg {
		width: 72px;
		height: 72px;
	}
	.lg svg {
		width: 36px;
	}
</style>
