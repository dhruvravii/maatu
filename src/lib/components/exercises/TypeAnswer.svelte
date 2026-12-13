<script lang="ts">
	import { gradeEnglish, gradeTarget } from '#lib/core/answer.ts';
	import { getPack } from '#lib/core/context.ts';
	import CheckBar from './CheckBar.svelte';
	import Prompt from './Prompt.svelte';
	import type { ExProps } from './types';

	let { ex, onresult }: ExProps<'type'> = $props();
	const pack = getPack();
	let value = $state('');
	let done = $state(false);

	function check() {
		if (!value.trim()) return;
		done = true;
		const verdict =
			ex.dir === 'to-target'
				? gradeTarget(pack.script, value, [ex.q.r, ...(ex.q.alt ?? []), ...(ex.accept ?? [])])
				: gradeEnglish(value, ex.q.en, [...(ex.q.altEn ?? []), ...(ex.accept ?? [])]);
		onresult({ verdict, answer: ex.q, given: value });
	}
</script>

<Prompt q={ex.q} dir={ex.dir} instruction={ex.instruction ?? (ex.dir === 'to-en' ? 'Type the English' : `Type it in ${pack.name}`)} hint={ex.hint} />
<form
	class="stack"
	onsubmit={(e) => {
		e.preventDefault();
		check();
	}}
>
	<!-- svelte-ignore a11y_autofocus -->
	<input
		class="text-input"
		bind:value
		disabled={done}
		autofocus
		autocomplete="off"
		autocapitalize="off"
		spellcheck="false"
		enterkeyhint="done"
		placeholder={ex.dir === 'to-en' ? 'In English…' : 'Romanized, e.g. naanu bartiini'}
		{...{ autocorrect: 'off' }}
	/>
	{#if ex.dir === 'to-target'}<p class="tiny muted">{pack.script.typingHint}</p>{/if}
</form>
{#if !done}<CheckBar disabled={!value.trim()} onclick={check} />{/if}

<style>
	form {
		margin-top: 20px;
	}
</style>
