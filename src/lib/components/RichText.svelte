<script lang="ts">
	// Renders the tiny inline markup used in content: **bold**, *italic*, {{roman target text}}.
	import Target from './Target.svelte';

	let { text }: { text: string } = $props();

	type Part = { t: 'text' | 'b' | 'i' | 'kn'; v: string };
	const parts = $derived.by(() => {
		const out: Part[] = [];
		const re = /\*\*(.+?)\*\*|\*(.+?)\*|\{\{(.+?)\}\}/g;
		let last = 0;
		for (const m of text.matchAll(re)) {
			if (m.index! > last) out.push({ t: 'text', v: text.slice(last, m.index) });
			if (m[1]) out.push({ t: 'b', v: m[1] });
			else if (m[2]) out.push({ t: 'i', v: m[2] });
			else out.push({ t: 'kn', v: m[3] });
			last = m.index! + m[0].length;
		}
		if (last < text.length) out.push({ t: 'text', v: text.slice(last) });
		return out;
	});
</script>

{#each parts as part, i (i)}{#if part.t === 'b'}<strong>{part.v}</strong>{:else if part.t === 'i'}<em>{part.v}</em>{:else if part.t === 'kn'}<Target
			r={part.v}
			script={false}
		/>{:else}{part.v}{/if}{/each}
