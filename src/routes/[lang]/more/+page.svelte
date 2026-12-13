<script lang="ts">
	import { resolve } from '$app/paths';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const lang = $derived(data.pack.code);
	const links = $derived([
		{ href: resolve('/[lang]/phrasebook', { lang }), title: 'Phrasebook', text: 'Survival phrases with audio, searchable.' },
		{ href: resolve('/[lang]/script', { lang }), title: `${data.pack.script.name} script & sounds`, text: 'Pronunciation guide and a live transliterator.' },
		{ href: resolve('/[lang]/resources', { lang }), title: 'Textbooks & resources', text: 'The books and courses this curriculum follows.' },
		{ href: resolve('/[lang]/settings', { lang }), title: 'Settings', text: 'Script, romanization, audio, microphone, install on iPhone.' },
		{ href: resolve('/'), title: 'Other languages', text: 'Switch course.' }
	]);
</script>

<div class="page stack">
	<h1>More</h1>
	{#each links as l (l.title)}
		<a class="card link" href={l.href}><strong>{l.title}</strong><span class="small muted">{l.text}</span></a>
	{/each}
</div>

<style>
	.link {
		display: flex;
		flex-direction: column;
		text-decoration: none;
		color: inherit;
	}
</style>
