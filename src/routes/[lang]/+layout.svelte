<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { setPack } from '#lib/core/context.ts';
	import { persistSettings, settings } from '#lib/core/settings.svelte.ts';
	import { voice } from '#lib/core/voice.svelte.ts';
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();
	// The pack never changes within this layout instance (the route param is the language).
	// svelte-ignore state_referenced_locally
	setPack(data.pack);
	const lang = $derived(data.pack.code);

	$effect(() => {
		JSON.stringify(settings);
		persistSettings();
	});

	const inSession = $derived(
		['/[lang]/lesson/[lesson]', '/[lang]/review', '/[lang]/practice/[drill]', '/[lang]/unit/[unit]/dialogue', '/[lang]/read/[stage]'].includes(page.route.id ?? '')
	);

	const tabs = $derived([
		{ href: resolve('/[lang]', { lang }), label: 'Learn', icon: 'M4 19V6a2 2 0 0 1 2-2h12v15H6a2 2 0 0 0-2 2zm0 0a2 2 0 0 0 2 2h12', match: ['/[lang]', '/[lang]/unit/[unit]', '/[lang]/read'] },
		{ href: resolve('/[lang]/review', { lang }), label: 'Review', icon: 'M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5', match: ['/[lang]/review'] },
		{ href: resolve('/[lang]/practice', { lang }), label: 'Drills', icon: 'M13 3 4 14h7l-1 7 9-11h-7l1-7z', match: ['/[lang]/practice'] },
		{ href: resolve('/[lang]/reference', { lang }), label: 'Grammar', icon: 'M4 5h16M4 10h16M4 15h10M4 20h7', match: ['/[lang]/reference'] },
		{ href: resolve('/[lang]/more', { lang }), label: 'More', icon: 'M5 12h.01M12 12h.01M19 12h.01', match: ['/[lang]/more', '/[lang]/phrasebook', '/[lang]/script', '/[lang]/resources', '/[lang]/settings'] }
	]);
</script>

<svelte:head><title>Maatu · {data.pack.name}</title></svelte:head>

{@render children()}

{#if voice.status === 'fallback' && !voice.dismissed && !inSession}
	<div class="voice-note">
		<span class="small">{data.pack.speechFallback?.label}. See Settings for better audio.</span>
		<button class="btn ghost" onclick={() => (voice.dismissed = true)}>OK</button>
	</div>
{/if}

{#if !inSession}
	<nav class="tabbar" aria-label="Main">
		{#each tabs as t (t.label)}
			<a href={t.href} class:active={t.match.includes(page.route.id ?? '')} aria-current={t.match.includes(page.route.id ?? '') ? 'page' : undefined}>
				<svg viewBox="0 0 24 24" aria-hidden="true"><path d={t.icon} fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>
				<span>{t.label}</span>
			</a>
		{/each}
	</nav>
{/if}

<style>
	.tabbar {
		position: fixed;
		left: 0;
		right: 0;
		bottom: 0;
		z-index: 40;
		display: flex;
		justify-content: space-around;
		height: calc(var(--tabbar-h) + var(--safe-bottom));
		padding-bottom: var(--safe-bottom);
		background: color-mix(in srgb, var(--surface) 92%, transparent);
		backdrop-filter: blur(12px);
		-webkit-backdrop-filter: blur(12px);
		border-top: 1px solid var(--line);
	}
	.tabbar a {
		flex: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 2px;
		max-width: 120px;
		font-size: 0.7rem;
		font-weight: 600;
		color: var(--ink-3);
		text-decoration: none;
	}
	.tabbar a.active {
		color: var(--accent);
	}
	.tabbar svg {
		width: 24px;
		height: 24px;
	}
	.voice-note {
		position: fixed;
		left: 12px;
		right: 12px;
		bottom: calc(var(--tabbar-h) + var(--safe-bottom) + 8px);
		z-index: 41;
		display: flex;
		align-items: center;
		gap: 8px;
		max-width: 696px;
		margin: 0 auto;
		padding: 8px 8px 8px 14px;
		border-radius: var(--radius);
		background: var(--gold-soft);
		border: 1px solid var(--gold);
	}
</style>
