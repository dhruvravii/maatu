<script lang="ts">
	import { resolve } from '$app/paths';
	import { conversationLibrary, talkLessonId } from '#lib/core/conversations.ts';
	import { progressFor } from '#lib/core/progress.svelte.ts';
	import { settings } from '#lib/core/settings.svelte.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const pack = $derived(data.pack);
	const lang = $derived(pack.code);
	const progress = $derived(progressFor(lang));
	const library = $derived(conversationLibrary(pack));
	const themes = $derived([...new Set(library.map((c) => c.theme))]);
	const randomDrills = $derived(pack.drills.filter((d) => d.id.startsWith('talk')));
	const levelLabel = ['', 'Beginner', 'Intermediate', 'Advanced'];
</script>

<div class="page stack">
	<a class="back small" href={resolve('/[lang]/practice', { lang })}>← Drills</a>
	<header>
		<h1>Conversations</h1>
		<p class="muted">Play your part in real-life conversations. Say every line out loud — that’s the point.</p>
	</header>

	<section class="card stack">
		<h3>Make it harder</h3>
		<label class="toggle">
			<input type="checkbox" bind:checked={settings.listenOnly} />
			<span><strong>Listen only</strong><br /><span class="small muted">The other person’s lines are audio only — understand them by ear. Tap “show text” if you’re stuck.</span></span>
		</label>
		<label class="toggle">
			<input type="checkbox" bind:checked={settings.answerFromMemory} />
			<span><strong>Answer from memory</strong><br /><span class="small muted">No choices: you see what to say in English, say it, then check yourself.</span></span>
		</label>
	</section>

	{#each randomDrills as d (d.id)}
		<a class="card random" href={resolve('/[lang]/practice/[drill]', { lang, drill: d.id })}>
			<span class="dice" aria-hidden="true">🎲</span>
			<span class="grow"><strong>{d.title}</strong><span class="small muted">{d.description}</span></span>
			<span class="go">›</span>
		</a>
	{/each}

	{#each themes as theme (theme)}
		<section class="stack">
			<h2>{theme}</h2>
			{#each library.filter((c) => c.theme === theme) as c (c.id)}
				{@const done = progress.data.lessons[talkLessonId(c.id)]}
				<a class="card convo" href={resolve('/[lang]/talk/[id]', { lang, id: c.id })}>
					<span class="n" class:done>{done ? '✓' : '💬'}</span>
					<span class="grow">
						<strong>{c.dialogue.title}</strong>
						<span class="small muted">{c.dialogue.setting}</span>
						<span class="tiny muted">{levelLabel[c.level]} · {c.dialogue.lines.filter((l) => l.you).length} turns{done ? ` · best ${Math.round(done.best * 100)}%` : ''}</span>
						{#if c.credits?.length}<span class="tiny muted credits">{c.credits.join(' · ')}</span>{/if}
					</span>
				</a>
			{/each}
		</section>
	{/each}
</div>

<style>
	.back {
		text-decoration: none;
		color: var(--ink-2);
	}
	header p {
		margin: 0;
	}
	h3 {
		margin: 0;
	}
	.toggle {
		display: flex;
		gap: 12px;
		align-items: flex-start;
	}
	.toggle input {
		width: 22px;
		height: 22px;
		flex: none;
		margin-top: 2px;
		accent-color: var(--accent);
	}
	.random,
	.convo {
		display: flex;
		align-items: center;
		gap: 12px;
		text-decoration: none;
		color: inherit;
	}
	.random {
		border: 2px solid var(--accent);
	}
	.dice {
		font-size: 1.6rem;
	}
	.grow {
		flex: 1;
		display: flex;
		flex-direction: column;
		gap: 2px;
		min-width: 0;
	}
	.go {
		font-size: 1.5rem;
		color: var(--ink-3);
	}
	.n {
		display: grid;
		place-items: center;
		flex: none;
		width: 40px;
		height: 40px;
		border-radius: 50%;
		background: var(--gold-soft);
	}
	.n.done {
		background: var(--good);
		color: #fff;
		font-weight: 700;
	}
	h2 {
		margin: 8px 0 0;
	}
	.credits {
		font-style: italic;
	}
</style>
