<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import SessionRunner from '#lib/components/SessionRunner.svelte';
	import { progressFor } from '#lib/core/progress.svelte.ts';
	import { createRng } from '#lib/core/random.ts';
	import { readingLessonId, readingSession } from '#lib/core/reading.ts';
	import { cardId } from '#lib/core/session.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const pack = $derived(data.pack);
	const items = $derived(readingSession(pack, data.index, createRng()));
	const back = () => goto(resolve('/[lang]/read', { lang: pack.code }));

	function finish(s: { firstTryCorrect: number; total: number }) {
		const progress = progressFor(pack.code);
		progress.completeLesson(readingLessonId(data.stage.id), s.firstTryCorrect / s.total);
		const letters = data.stage.letters.map((l) => ({ r: l.roman, n: l.glyph, en: l.hint, letter: true }));
		const words = data.stage.written ? [] : data.stage.words;
		progress.addCards([...letters, ...words].map((p) => ({ id: cardId(pack, p), phrase: p })));
		progress.touch(10 + s.firstTryCorrect);
	}
</script>

{#key data.stage.id}
	<SessionRunner {items} onclose={back} onfinish={finish} />
{/key}
