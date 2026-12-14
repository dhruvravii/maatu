<script lang="ts">
	import { settings } from '#lib/core/settings.svelte.ts';
	import type { Exercise } from '#lib/core/types.ts';
	import Build from './Build.svelte';
	import Dialogue from './Dialogue.svelte';
	import Fill from './Fill.svelte';
	import Letter from './Letter.svelte';
	import Listen from './Listen.svelte';
	import Match from './Match.svelte';
	import Mcq from './Mcq.svelte';
	import Read from './Read.svelte';
	import Speak from './Speak.svelte';
	import Spell from './Spell.svelte';
	import Transform from './Transform.svelte';
	import TypeAnswer from './TypeAnswer.svelte';
	import type { ExResult } from './types';

	let {
		ex,
		onresult,
		conversationModes = false
	}: { ex: Exercise; onresult: (r: ExResult) => void; conversationModes?: boolean } = $props();
</script>

{#if ex.kind === 'mcq'}<Mcq {ex} {onresult} />
{:else if ex.kind === 'type'}<TypeAnswer {ex} {onresult} />
{:else if ex.kind === 'build'}<Build {ex} {onresult} />
{:else if ex.kind === 'listen'}<Listen {ex} {onresult} />
{:else if ex.kind === 'speak'}<Speak {ex} {onresult} />
{:else if ex.kind === 'match'}<Match {ex} {onresult} />
{:else if ex.kind === 'fill'}<Fill {ex} {onresult} />
{:else if ex.kind === 'transform'}<Transform {ex} {onresult} />
{:else if ex.kind === 'dialogue'}<Dialogue
		{ex}
		{onresult}
		recall={conversationModes && settings.answerFromMemory}
		listenOnly={conversationModes && settings.listenOnly}
	/>
{:else if ex.kind === 'letter'}<Letter {ex} {onresult} />
{:else if ex.kind === 'read'}<Read {ex} {onresult} />
{:else if ex.kind === 'spell'}<Spell {ex} {onresult} />
{/if}
