/**
 * Thin wrappers over the Web Speech API. Support varies a lot by platform:
 * - Kannada TTS voices exist on Android/ChromeOS and some desktop setups, but often not on iOS.
 *   Packs can supply `SpeechFallback` (e.g. Kannada → Devanagari read by a Hindi voice).
 * - Recognition exists in Chrome and iOS Safari (14.5+); language coverage depends on the OS.
 * Speaking must start inside a user gesture on iOS, so callers invoke `speak` from click handlers.
 */

import type { SpeechFallback } from './types';

export type VoiceStatus = 'native' | 'fallback' | 'none';

let voices: SpeechSynthesisVoice[] = [];

function loadVoices() {
	if (typeof speechSynthesis === 'undefined') return;
	voices = speechSynthesis.getVoices();
}

if (typeof speechSynthesis !== 'undefined') {
	loadVoices();
	speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
}

function findVoice(lang: string): SpeechSynthesisVoice | undefined {
	const want = lang.toLowerCase();
	const prefix = want.split('-')[0];
	const norm = (v: SpeechSynthesisVoice) => v.lang.toLowerCase().replace('_', '-');
	return voices.find((v) => norm(v) === want) ?? voices.find((v) => norm(v).startsWith(prefix + '-') || norm(v) === prefix);
}

export function voiceStatus(lang: string, fallback?: SpeechFallback): VoiceStatus {
	if (typeof speechSynthesis === 'undefined') return 'none';
	loadVoices();
	if (findVoice(lang)) return 'native';
	if (fallback && findVoice(fallback.lang)) return 'fallback';
	return 'none';
}

export function speak(
	native: string,
	opts: { lang: string; rate?: number; fallback?: SpeechFallback; onend?: () => void }
): VoiceStatus {
	if (typeof speechSynthesis === 'undefined') return 'none';
	loadVoices();
	speechSynthesis.cancel();
	let voice = findVoice(opts.lang);
	let text = native;
	let lang = opts.lang;
	let status: VoiceStatus = 'native';
	if (!voice && opts.fallback) {
		voice = findVoice(opts.fallback.lang);
		if (voice) {
			text = opts.fallback.convert(native);
			lang = opts.fallback.lang;
			status = 'fallback';
		}
	}
	if (!voice) status = 'none';
	const u = new SpeechSynthesisUtterance(text);
	u.lang = lang;
	if (voice) u.voice = voice;
	u.rate = opts.rate ?? 0.9;
	if (opts.onend) u.onend = opts.onend;
	// Even with no matching voice we still try: some browsers pick a voice from `lang` alone.
	speechSynthesis.speak(u);
	return status;
}

export function playAudio(src: string, rate = 1) {
	const a = new Audio(src);
	a.playbackRate = rate;
	return a.play();
}

// ---------------------------------------------------------------------------
// Recognition
// ---------------------------------------------------------------------------

interface RecognitionLike {
	lang: string;
	interimResults: boolean;
	maxAlternatives: number;
	continuous: boolean;
	start(): void;
	stop(): void;
	abort(): void;
	onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
	onerror: ((e: { error: string }) => void) | null;
	onend: (() => void) | null;
}

function recognitionCtor(): (new () => RecognitionLike) | undefined {
	if (typeof window === 'undefined') return undefined;
	const w = window as unknown as Record<string, unknown>;
	return (w.SpeechRecognition ?? w.webkitSpeechRecognition) as (new () => RecognitionLike) | undefined;
}

export function canRecognize(): boolean {
	return !!recognitionCtor();
}

export interface Listening {
	result: Promise<string[]>;
	stop(): void;
}

/** Start listening; resolves with alternative transcripts (best first). */
export function listen(lang: string, timeoutMs = 8000): Listening {
	const Ctor = recognitionCtor();
	if (!Ctor) return { result: Promise.reject(new Error('unsupported')), stop() {} };
	const rec = new Ctor();
	rec.lang = lang;
	rec.interimResults = false;
	rec.maxAlternatives = 5;
	rec.continuous = false;
	let timer: ReturnType<typeof setTimeout>;
	const result = new Promise<string[]>((resolve, reject) => {
		let got: string[] = [];
		rec.onresult = (e) => {
			const r = e.results[0];
			got = Array.from({ length: r.length }, (_, i) => r[i].transcript.trim());
		};
		rec.onerror = (e) => reject(new Error(e.error));
		rec.onend = () => {
			clearTimeout(timer);
			resolve(got);
		};
		rec.start();
		timer = setTimeout(() => rec.stop(), timeoutMs);
	});
	return { result, stop: () => rec.stop() };
}
