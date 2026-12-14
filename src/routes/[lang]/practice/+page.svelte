<script lang="ts">
	import { resolve } from '$app/paths';
	import { conversationLibrary } from '#lib/core/conversations.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const pack = $derived(data.pack);
</script>

<div class="page stack">
	<h1>Practice</h1>
	<p class="muted">Generated from the grammar engine, so they never run out. Use them after each unit until the forms come without thinking — then say them out loud.</p>
	<a class="card talk" href={resolve('/[lang]/talk', { lang: pack.code })}>
		<span class="big" aria-hidden="true">💬</span>
		<span class="grow">
			<strong>Conversations</strong>
			<span class="small muted">Role-play real situations — {conversationLibrary(pack).length} scenes plus unlimited random ones. Listen-only and from-memory modes.</span>
		</span>
	</a>
	<h2>Grammar drills</h2>
	{#each pack.drills.filter((d) => !d.id.startsWith('talk')) as d (d.id)}
		<a class="card drill" href={resolve('/[lang]/practice/[drill]', { lang: pack.code, drill: d.id })}>
			<strong>{d.title}</strong>
			<span class="small muted">{d.description}</span>
		</a>
	{/each}
</div>

<style>
	.talk {
		display: flex;
		align-items: center;
		gap: 14px;
		text-decoration: none;
		color: inherit;
		border: 2px solid var(--accent);
	}
	.big {
		font-size: 2rem;
	}
	.grow {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}
	h2 {
		margin: 8px 0 0;
	}
	.drill {
		display: flex;
		flex-direction: column;
		gap: 2px;
		text-decoration: none;
		color: inherit;
	}
</style>
