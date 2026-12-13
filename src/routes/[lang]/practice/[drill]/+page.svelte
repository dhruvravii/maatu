<script lang="ts">
	import { resolve } from '$app/paths';
	import SessionRunner from '#lib/components/SessionRunner.svelte';
	import { progressFor } from '#lib/core/progress.svelte.ts';
	import { createRng } from '#lib/core/random.ts';
	import { drillSession, type SessionItem } from '#lib/core/session.ts';
	import { settings } from '#lib/core/settings.svelte.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const pack = $derived(data.pack);
	const drill = $derived(data.drill);
	let selected = $state<Record<string, string[]>>({});
	let items = $state<SessionItem[] | null>(null);

	function toggle(group: string, id: string) {
		const cur = selected[group] ?? [];
		selected[group] = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id];
	}

	function start() {
		items = drillSession(drill.generate(createRng(), settings.sessionLength, $state.snapshot(selected)));
	}
</script>

{#if items}
	<SessionRunner
		{items}
		onclose={() => (items = null)}
		ongrade={() => progressFor(pack.code).countDrill()}
		onfinish={(s) => progressFor(pack.code).touch(5 + s.firstTryCorrect)}
	/>
{:else}
	<div class="page stack">
		<a class="back small" href={resolve('/[lang]/practice', { lang: pack.code })}>← Drills</a>
		<h1>{drill.title}</h1>
		<p class="muted">{drill.description}</p>
		{#each drill.options ?? [] as group (group.id)}
			<div class="card stack">
				<h3>{group.label}</h3>
				<p class="tiny muted">Pick some to focus on, or leave all off for a mix.</p>
				<div class="chips">
					{#each group.choices as c (c.id)}
						<button class="pick" class:on={selected[group.id]?.includes(c.id)} onclick={() => toggle(group.id, c.id)}>{c.label}</button>
					{/each}
				</div>
			</div>
		{/each}
		<button class="btn primary block" onclick={start}>Start {settings.sessionLength} questions</button>
	</div>
{/if}

<style>
	.back {
		text-decoration: none;
		color: var(--ink-2);
	}
	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
	}
	.pick {
		min-height: 40px;
		padding: 0 14px;
		border-radius: 999px;
		border: 1px solid var(--line);
		background: var(--surface);
	}
	.pick.on {
		background: var(--accent);
		border-color: var(--accent);
		color: var(--accent-ink);
	}
</style>
