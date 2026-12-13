<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import SessionRunner from '#lib/components/SessionRunner.svelte';
	import { progressFor } from '#lib/core/progress.svelte.ts';
	import { createRng } from '#lib/core/random.ts';
	import { cardId, lessonSession } from '#lib/core/session.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const pack = $derived(data.pack);
	const items = $derived(lessonSession(pack, data.lesson, createRng()));
	const back = () => goto(resolve('/[lang]/unit/[unit]', { lang: pack.code, unit: data.unit.id }));
</script>

{#key data.lesson.id}
	<SessionRunner
		{items}
		onclose={back}
		onfinish={(s) => {
			const progress = progressFor(pack.code);
			progress.completeLesson(data.lesson.id, s.firstTryCorrect / s.total);
			progress.addCards(
				data.lesson.vocab
					.filter((v) => !/…|^-| \/ /.test(v.r))
					.map((v) => ({ id: cardId(pack, v), phrase: v }))
			);
			progress.touch(10 + s.firstTryCorrect);
		}}
	/>
{/key}
