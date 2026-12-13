import type { ScriptSystem } from './types';

export type Verdict = 'correct' | 'close' | 'wrong';

const ENGLISH_FILLER = /\b(a|an|the)\b/g;

export function englishKey(s: string): string {
	return s
		.toLowerCase()
		.replace(/\(.*?\)/g, '')
		.replace(/[’']/g, '')
		.replace(/[^a-z0-9 ]+/g, ' ')
		.replace(ENGLISH_FILLER, ' ')
		.replace(/\s+/g, ' ')
		.trim();
}

export function levenshtein(a: string, b: string): number {
	if (a === b) return 0;
	const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
	for (let i = 1; i <= a.length; i++) {
		let diag = prev[0];
		prev[0] = i;
		for (let j = 1; j <= b.length; j++) {
			const tmp = prev[j];
			prev[j] = Math.min(prev[j] + 1, prev[j - 1] + 1, diag + (a[i - 1] === b[j - 1] ? 0 : 1));
			diag = tmp;
		}
	}
	return prev[b.length];
}

export function similarity(a: string, b: string): number {
	const max = Math.max(a.length, b.length);
	return max === 0 ? 1 : 1 - levenshtein(a, b) / max;
}

/** Grade a typed target-language answer against every accepted form. */
export function gradeTarget(script: ScriptSystem, given: string, accepted: string[]): Verdict {
	const g = script.strictKey(given);
	if (!g) return 'wrong';
	if (accepted.some((a) => script.strictKey(a) === g)) return 'correct';
	const gl = script.looseKey(given);
	if (accepted.some((a) => script.looseKey(a) === gl)) return 'close';
	if (accepted.some((a) => similarity(script.looseKey(a), gl) >= 0.88)) return 'close';
	return 'wrong';
}

/** Grade a typed English answer. Splits alternatives like "yes / okay". */
export function gradeEnglish(given: string, expected: string, accept: string[] = []): Verdict {
	const g = englishKey(given);
	if (!g) return 'wrong';
	const candidates = [expected, ...accept].flatMap((e) => e.split(/\s*[/;]\s*/)).map(englishKey);
	if (candidates.includes(g)) return 'correct';
	if (candidates.some((c) => similarity(c, g) >= 0.85)) return 'close';
	return 'wrong';
}

/**
 * Grade speech-recognition alternatives (native script) against the expected romanized phrase.
 * Recognizers mangle spoken colloquial forms, so this is deliberately forgiving.
 */
export function gradeSpeech(
	script: ScriptSystem,
	transcripts: string[],
	expected: string
): { verdict: Verdict; heard: string; score: number } {
	const target = script.looseKey(expected);
	let best = { verdict: 'wrong' as Verdict, heard: transcripts[0] ?? '', score: 0 };
	for (const t of transcripts) {
		const roman = /[a-z]/i.test(t) ? t : script.toRoman(t);
		const score = similarity(script.looseKey(roman), target);
		if (score > best.score) best = { verdict: best.verdict, heard: t, score };
	}
	best.verdict = best.score >= 0.8 ? 'correct' : best.score >= 0.6 ? 'close' : 'wrong';
	return best;
}
