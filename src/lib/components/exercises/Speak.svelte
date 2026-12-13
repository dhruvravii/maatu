<script lang="ts">
	// Speaking practice. Uses speech recognition when the browser offers it for this language;
	// otherwise (or if it fails) falls back to shadowing + honest self-assessment.
	import { onMount } from 'svelte';
	import { gradeSpeech } from '#lib/core/answer.ts';
	import { getPack } from '#lib/core/context.ts';
	import { settings } from '#lib/core/settings.svelte.ts';
	import { canRecognize, listen, type Listening } from '#lib/core/speech.ts';
	import { sayPhrase } from '#lib/core/voice.svelte.ts';
	import PhraseView from '../PhraseView.svelte';
	import type { ExProps } from './types';

	let { ex, onresult }: ExProps<'speak'> = $props();
	const pack = getPack();
	let micOk = $state(settings.useMic && canRecognize());
	let phase = $state<'ready' | 'listening' | 'heard' | 'done'>('ready');
	let revealed = $state(false);
	let heard = $state('');
	let score = $state(0);
	let micError = $state('');
	let session: Listening | null = null;

	onMount(() => {
		if (!ex.recall && settings.autoplay) sayPhrase(pack, ex.q);
		return () => session?.stop();
	});

	async function record() {
		phase = 'listening';
		revealed = true;
		session = listen(pack.speechLang);
		try {
			const alts = await session.result;
			if (!alts.length) {
				phase = 'ready';
				micError = 'Didn’t catch that — try again, closer to the mic.';
				return;
			}
			const g = gradeSpeech(pack.script, alts, ex.q.r);
			heard = g.heard;
			score = g.score;
			phase = 'heard';
			if (g.verdict !== 'wrong') finish(g.verdict, heard);
		} catch (e) {
			const msg = (e as Error).message;
			micOk = false;
			phase = 'ready';
			micError =
				msg === 'not-allowed' || msg === 'service-not-allowed'
					? 'Microphone permission was denied. Say it aloud and check yourself instead.'
					: `Speech recognition for ${pack.name} isn’t available here. Say it aloud and check yourself instead.`;
		}
	}

	function finish(verdict: 'correct' | 'close' | 'wrong', given?: string) {
		phase = 'done';
		onresult({ verdict, answer: ex.q, given, note: verdict === 'correct' ? undefined : 'Listen again and repeat it a few times.' });
	}
</script>

<p class="instr">{ex.instruction ?? (ex.recall ? `Say this in ${pack.name}` : 'Say this out loud')}</p>

<div class="card">
	{#if ex.recall && !revealed}
		<div class="english">{ex.q.en}</div>
	{:else}
		<PhraseView phrase={ex.q} size="lg" />
	{/if}
</div>

{#if micError}<p class="small warn">{micError}</p>{/if}

{#if phase === 'heard'}
	<div class="heard">
		<p class="small muted">I heard:</p>
		<p class="kn">{heard || '…'}</p>
		<p class="small muted">Match {Math.round(score * 100)}%. Recognisers struggle with colloquial forms, so trust your ear too.</p>
	</div>
{/if}

{#if phase !== 'done'}
	<div class="bar">
		<div class="inner">
			{#if micOk}
				<button class="mic" class:on={phase === 'listening'} onclick={() => (phase === 'listening' ? session?.stop() : record())} aria-label="Speak">
					<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor" /><path d="M6 11a6 6 0 0 0 12 0M12 17v4" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" /></svg>
					{phase === 'listening' ? 'Listening… tap to stop' : phase === 'heard' ? 'Try again' : 'Tap and speak'}
				</button>
				{#if phase === 'heard'}
					<div class="row">
						<button class="btn block" onclick={() => finish('wrong', heard)}>Skip</button>
						<button class="btn good block" onclick={() => finish('correct', heard)}>I said it right</button>
					</div>
				{:else if phase === 'ready'}
					<div class="row">
						<button class="btn ghost block small" onclick={() => finish('close')}>Can’t talk now</button>
						<button class="btn ghost block small" onclick={() => (micOk = false)}>Rate myself</button>
					</div>
				{/if}
			{:else if ex.recall && !revealed}
				<button class="btn primary block" onclick={() => { revealed = true; sayPhrase(pack, ex.q); }}>I’ve said it — show answer</button>
			{:else}
				<p class="tiny muted center">Say it aloud (shadow the audio), then rate yourself honestly.</p>
				<div class="row">
					<button class="btn block" onclick={() => finish('wrong')}>Not yet</button>
					<button class="btn good block" onclick={() => finish('correct')}>I said it</button>
				</div>
			{/if}
		</div>
	</div>
{/if}

<style>
	.instr {
		font-weight: 700;
		font-size: 1.1rem;
	}
	.english {
		font-size: 1.4rem;
		font-weight: 600;
	}
	.warn {
		color: var(--warn);
		margin-top: 12px;
	}
	.heard {
		margin-top: 16px;
		padding: 12px;
		background: var(--surface-2);
		border-radius: var(--radius-sm);
	}
	.heard p {
		margin: 0 0 4px;
	}
	.center {
		text-align: center;
		margin: 0;
	}
	.bar {
		position: fixed;
		left: 0;
		right: 0;
		bottom: 0;
		padding: 12px 16px calc(12px + var(--safe-bottom));
		background: var(--bg);
		border-top: 1px solid var(--line);
		z-index: 20;
	}
	.inner {
		max-width: 720px;
		margin: 0 auto;
		display: flex;
		flex-direction: column;
		gap: 8px;
	}
	.mic {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 10px;
		min-height: 56px;
		border-radius: var(--radius);
		border: 2px solid var(--accent);
		background: var(--accent-soft);
		color: var(--accent);
		font-weight: 700;
	}
	.mic svg {
		width: 24px;
	}
	.mic.on {
		background: var(--accent);
		color: var(--accent-ink);
		animation: pulse 1.2s infinite;
	}
	@keyframes pulse {
		50% {
			opacity: 0.75;
		}
	}
</style>
