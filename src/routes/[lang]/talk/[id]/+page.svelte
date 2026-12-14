<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import SessionRunner from '#lib/components/SessionRunner.svelte';
	import { talkLessonId } from '#lib/core/conversations.ts';
	import { progressFor } from '#lib/core/progress.svelte.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const lang = $derived(data.pack.code);
	const back = () => goto(resolve('/[lang]/talk', { lang }));
</script>

{#key data.conversation.id}
	<SessionRunner
		items={[{ ex: data.conversation.dialogue }]}
		conversationModes
		onclose={back}
		onfinish={(s) => {
			const progress = progressFor(lang);
			progress.completeLesson(talkLessonId(data.conversation.id), s.firstTryCorrect / s.total);
			progress.touch(5 + 5 * s.firstTryCorrect);
		}}
	/>
{/key}
