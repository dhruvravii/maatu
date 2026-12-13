<script lang="ts">
	import type { Snippet } from 'svelte';
	let {
		disabled = false,
		label = 'Check',
		onclick,
		secondary
	}: { disabled?: boolean; label?: string; onclick: () => void; secondary?: Snippet } = $props();
</script>

<div class="bar">
	<div class="inner">
		{@render secondary?.()}
		<button class="btn primary block" {disabled} {onclick}>{label}</button>
	</div>
</div>

<style>
	.bar {
		position: fixed;
		left: 0;
		right: 0;
		bottom: 0;
		padding: 12px 16px calc(12px + var(--safe-bottom));
		background: var(--bg);
		border-top: 1px solid var(--line);
		z-index: 20;
	}
	.inner {
		max-width: 720px;
		margin: 0 auto;
		display: flex;
		gap: 8px;
	}
</style>
