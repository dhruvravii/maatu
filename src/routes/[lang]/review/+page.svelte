<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import SessionRunner from '#lib/components/SessionRunner.svelte';
	import { progressFor } from '#lib/core/progress.svelte.ts';
	import { createRng } from '#lib/core/random.ts';
	import { completedStage, knownUnits } from '#lib/core/reading.ts';
	import { reviewSession, type SessionItem } from '#lib/core/session.ts';
	import { settings } from '#lib/core/settings.svelte.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const pack = $derived(data.pack);
	const progress = $derived(progressFor(pack.code));
	const total = $derived(Object.keys(progress.data.cards).length);
	let items = $state<SessionItem[] | null>(null);

	function start(extra = false) {
		const rng = createRng();
		const cards = extra
			? rng.sample(Object.values(progress.data.cards).sort((a, b) => a.interval - b.interval).slice(0, 40), settings.sessionLength)
			: progress.due;
		const stage = completedStage(pack, progress.data.lessons);
		const known = pack.reading && stage >= 0 ? knownUnits(pack.reading, stage) : undefined;
		items = reviewSession(pack, cards, rng, settings.sessionLength, known);
	}
	const home = () => goto(resolve('/[lang]', { lang: pack.code }));
</script>

{#if items}
	<SessionRunner
		{items}
		onclose={() => (items = null)}
		ongrade={(item, r) => item.cardId && progress.grade(item.cardId, r.verdict === 'correct' ? 2 : r.verdict === 'close' ? 1 : 0)}
		onfinish={(s) => progress.touch(5 + s.firstTryCorrect)}
	/>
{:else}
	<div class="page stack">
		<h1>Review</h1>
		<p class="muted">Words and phrases from finished lessons come back here on a spaced-repetition schedule — just before you’d forget them. Each review asks you to recognise <em>or</em> produce, often out loud.</p>
		<div class="card stack">
			<div class="big">{progress.due.length}</div>
			<p class="muted">due now · {total} in your deck</p>
			{#if progress.due.length}
				<button class="btn primary block" onclick={() => start()}>Review {Math.min(progress.due.length, settings.sessionLength)} items</button>
			{:else if total}
				<p>Nothing due. Nice work!</p>
				<button class="btn block" onclick={() => start(true)}>Practise weakest items anyway</button>
			{:else}
				<p>Finish a lesson to start your deck.</p>
				<button class="btn primary block" onclick={home}>Go to the course</button>
			{/if}
		</div>
	</div>
{/if}

<style>
	.big {
		font-size: 3rem;
		font-weight: 800;
		color: var(--accent);
		line-height: 1;
	}
	.card p {
		margin: 0;
	}
</style>
