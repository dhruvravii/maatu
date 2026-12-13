import { settings } from './settings.svelte';
import { playAudio, speak, voiceStatus, type VoiceStatus } from './speech';
import type { LanguagePack, Phrase } from './types';

/** Last speech outcome, so the UI can explain missing voices once instead of failing silently. */
export const voice = $state({ status: null as VoiceStatus | null, dismissed: false });

export function sayPhrase(pack: LanguagePack, ph: Pick<Phrase, 'r' | 'n' | 'audio'>, slow = false) {
	const rate = settings.speechRate * (slow ? 0.65 : 1);
	if (ph.audio) {
		playAudio(ph.audio, slow ? 0.75 : 1).catch(() => {});
		return;
	}
	const native = ph.n ?? pack.script.toNative(ph.r);
	voice.status = speak(native, { lang: pack.speechLang, rate, fallback: pack.speechFallback });
}

export function checkVoice(pack: LanguagePack): VoiceStatus {
	return voiceStatus(pack.speechLang, pack.speechFallback);
}
