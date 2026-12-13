<script lang="ts">
	import { onMount } from 'svelte';
	import { settings } from '#lib/core/settings.svelte.ts';
	import { progressFor } from '#lib/core/progress.svelte.ts';
	import { canRecognize, type VoiceStatus } from '#lib/core/speech.ts';
	import { checkVoice, sayPhrase } from '#lib/core/voice.svelte.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const pack = $derived(data.pack);
	let status = $state<VoiceStatus>('none');
	const mic = canRecognize();
	const standalone = typeof window !== 'undefined' && (matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone);
	const isIOS = typeof navigator !== 'undefined' && /iPad|iPhone|iPod/.test(navigator.userAgent);

	onMount(() => {
		status = checkVoice(pack);
		// Voices load asynchronously on some browsers.
		setTimeout(() => (status = checkVoice(pack)), 800);
	});

	function reset() {
		if (confirm(`Erase all ${pack.name} progress on this device?`)) progressFor(pack.code).reset();
	}
</script>

<div class="page stack">
	<h1>Settings</h1>

	<section class="card stack">
		<h2>Display</h2>
		<label class="row"><input type="checkbox" bind:checked={settings.showScript} /> Show {pack.script.name} script</label>
		<label class="row"><input type="checkbox" bind:checked={settings.showFormal} /> Show formal / written forms</label>
		<label class="row"><input type="checkbox" bind:checked={settings.scriptFirst[pack.code]} /> Script first: {pack.script.name} script instead of romanization (tap to reveal)</label>
		<div>
			<p class="small muted">Romanization</p>
			{#each pack.script.romanStyles as s (s.id)}
				<label class="row"><input type="radio" bind:group={settings.romanStyle} value={s.id} /> {s.label} <span class="muted small">— {s.example}</span></label>
			{/each}
		</div>
		<label class="stack-sm">
			<span class="small muted">Questions per session: {settings.sessionLength}</span>
			<input type="range" min="5" max="30" step="5" bind:value={settings.sessionLength} />
		</label>
	</section>

	<section class="card stack">
		<h2>Audio</h2>
		<p class="small">
			Voice: {#if status === 'native'}<strong class="good">{pack.name} voice available ✓</strong>
			{:else if status === 'fallback'}<strong class="warn">No {pack.name} voice — using an approximate Hindi voice</strong>
			{:else}<strong class="bad">No usable voice found</strong>{/if}
		</p>
		<button class="btn" onclick={() => sayPhrase(pack, { r: 'namaskaara, heegiddiira?' })}>▶ Test voice</button>
		{#if status !== 'native'}
			<p class="tiny muted">
				{#if isIOS}iPhone: Settings → Accessibility → Spoken Content → Voices. If {pack.name} is listed, download it, then reopen this app. Otherwise the Hindi voice gives a usable approximation; for authentic audio, shadow native speakers (see Resources).
				{:else}On Android/ChromeOS, install “Google Text-to-Speech” and add {pack.name}. On desktop Chrome/Edge, online voices may include {pack.name}.{/if}
			</p>
		{/if}
		<label class="row"><input type="checkbox" bind:checked={settings.autoplay} /> Play audio automatically</label>
		<label class="stack-sm">
			<span class="small muted">Speech speed: {settings.speechRate.toFixed(2)}×</span>
			<input type="range" min="0.5" max="1.2" step="0.05" bind:value={settings.speechRate} />
		</label>
	</section>

	<section class="card stack">
		<h2>Speaking</h2>
		<p class="small">Speech recognition: {mic ? 'supported by this browser' : 'not available in this browser'}.</p>
		<label class="row"><input type="checkbox" bind:checked={settings.useMic} disabled={!mic} /> Use the microphone to check speaking exercises</label>
		<p class="tiny muted">
			Recognition for {pack.name} depends on your device; colloquial forms are often mis-heard, so the app is lenient and always lets you self-assess. When unavailable,
			speaking exercises become shadowing: listen, repeat aloud, rate yourself.
		</p>
	</section>

	{#if isIOS && !standalone}
		<section class="card stack">
			<h2>Install on your iPhone</h2>
			<ol class="small">
				<li>Open this page in <strong>Safari</strong>.</li>
				<li>Tap the <strong>Share</strong> button.</li>
				<li>Choose <strong>Add to Home Screen</strong>.</li>
			</ol>
			<p class="tiny muted">It then opens full-screen like an app and works offline. Progress is stored on this device.</p>
		</section>
	{/if}

	<section class="card stack">
		<h2>Progress</h2>
		<p class="small muted">Stored only on this device. {Object.keys(progressFor(pack.code).data.cards).length} review cards, {progressFor(pack.code).data.drillsAnswered} drill answers.</p>
		<button class="btn" onclick={reset}>Reset {pack.name} progress</button>
	</section>
</div>

<style>
	label.row {
		min-height: 36px;
	}
	input[type='checkbox'],
	input[type='radio'] {
		width: 20px;
		height: 20px;
		accent-color: var(--accent);
	}
	input[type='range'] {
		width: 100%;
		accent-color: var(--accent);
	}
	.stack-sm {
		display: flex;
		flex-direction: column;
		gap: 4px;
	}
	.good {
		color: var(--good);
	}
	.warn {
		color: var(--warn);
	}
	.bad {
		color: var(--bad);
	}
	ol {
		margin: 0;
		padding-left: 1.2rem;
	}
	p {
		margin: 0;
	}
</style>
