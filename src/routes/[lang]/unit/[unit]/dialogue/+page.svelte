<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import SessionRunner from '#lib/components/SessionRunner.svelte';
	import { progressFor } from '#lib/core/progress.svelte.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const lang = $derived(data.pack.code);
	const back = () => goto(resolve('/[lang]/unit/[unit]', { lang, unit: data.unit.id }));
</script>

<SessionRunner
	items={[{ ex: data.dialogue }]}
	onclose={back}
	onfinish={(s) => progressFor(lang).touch(5 + s.firstTryCorrect * 5)}
/>
