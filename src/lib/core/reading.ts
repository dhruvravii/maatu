/**
 * Reading-course engine, independent of any particular script. A word is "readable" once every
 * letter and vowel sign (code point) in its native spelling has been introduced by some stage.
 */
import type { SessionItem } from './session.ts';
import type { Exercise, LanguagePack, Phrase, ReadingCourse, ReadingLetter, Rng } from './types.ts';

/** Letters and combining marks of a native string (spaces and punctuation ignored). */
export function units(native: string): string[] {
	return [...native.normalize('NFC')].filter((c) => /[\p{L}\p{M}]/u.test(c));
}

const letterUnits = (l: ReadingLetter) => units(l.unlocks ?? l.glyph);

/** Everything readable after completing stages 0..index (inclusive). */
export function knownUnits(course: ReadingCourse, index: number): Set<string> {
	const known = new Set<string>();
	for (const stage of course.stages.slice(0, index + 1)) for (const l of stage.letters) letterUnits(l).forEach((u) => known.add(u));
	return known;
}

export function isReadable(native: string, known: Set<string>): boolean {
	const u = units(native);
	return u.length > 0 && u.every((c) => known.has(c));
}

/** User-perceived characters (akshara-ish clusters), used for spelling tiles. */
export function graphemes(native: string, lang: string): string[] {
	const seg = new Intl.Segmenter(lang, { granularity: 'grapheme' });
	return [...seg.segment(native)].map((s) => s.segment).filter((g) => g.trim());
}

export const nativeOf = (pack: LanguagePack, p: Phrase, written = false) =>
	written && p.formal ? pack.script.toNative(p.formal) : (p.n ?? pack.script.toNative(p.r));

export const readingLessonId = (stageId: string) => `read:${stageId}`;

/** Index of the furthest completed stage, or -1. */
export function completedStage(pack: LanguagePack, done: Record<string, unknown>): number {
	const stages = pack.reading?.stages ?? [];
	let last = -1;
	stages.forEach((s, i) => {
		if (done[readingLessonId(s.id)]) last = i;
	});
	return last;
}

/** All phrases in the pack (course vocab + reading words) the learner could read at this point. */
export function readableVocab(pack: LanguagePack, known: Set<string>): Phrase[] {
	const all = [...pack.units.flatMap((u) => u.lessons.flatMap((l) => l.vocab)), ...(pack.reading?.stages.flatMap((s) => s.words) ?? [])];
	const seen = new Set<string>();
	return all.filter((p) => {
		if (p.r.includes('…') || p.r.startsWith('-') || p.r.includes(' / ')) return false;
		const n = nativeOf(pack, p);
		if (seen.has(n) || !isReadable(n, known)) return false;
		seen.add(n);
		return true;
	});
}

function letterExercises(pool: ReadingLetter[], l: ReadingLetter, rng: Rng): Exercise[] {
	const others = pool.filter((o) => o.roman !== l.roman && o.glyph !== l.glyph);
	return [
		{ kind: 'letter', glyph: l.glyph, roman: l.roman, dir: 'to-sound', distractors: rng.sample(others.map((o) => o.roman), 3), explain: l.hint },
		{ kind: 'letter', glyph: l.glyph, roman: l.roman, dir: 'to-glyph', distractors: rng.sample(others.map((o) => o.glyph), 3), explain: l.hint }
	];
}

function wordExercise(pack: LanguagePack, p: Phrase, others: Phrase[], rng: Rng, turn: number, written: boolean): Exercise {
	const distractors = rng.sample(others.filter((o) => o.en !== p.en).map((o) => o.en), 3);
	const mode = turn % 3;
	if (mode === 0 && distractors.length >= 2) return { kind: 'read', q: p, mode: 'meaning', distractors, written };
	if (mode === 1 || written) return { kind: 'read', q: p, mode: 'transcribe', written };
	const tiles = graphemes(nativeOf(pack, p), pack.speechLang);
	const extra = rng.sample(
		others.flatMap((o) => graphemes(nativeOf(pack, o), pack.speechLang)).filter((g) => !tiles.includes(g)),
		2
	);
	return { kind: 'spell', q: p, extra };
}

/** A practice session for one reading stage: new letters, review letters, then words. */
export function readingSession(pack: LanguagePack, index: number, rng: Rng): SessionItem[] {
	const course = pack.reading!;
	const stage = course.stages[index];
	const pool = course.stages.slice(0, index + 1).flatMap((s) => s.letters);
	const earlier = course.stages.slice(0, index).flatMap((s) => s.letters);
	const items: Exercise[] = [];

	const fresh = stage.letters.slice(0, 10);
	// First see each new letter, then recall them in mixed order.
	const intro = fresh.map((l) => letterExercises(pool, l, rng));
	items.push(...intro.map(([toSound]) => toSound));
	const recall = rng.shuffle([...intro.map(([, toGlyph]) => toGlyph), ...rng.sample(earlier, 3).map((l) => rng.pick(letterExercises(pool, l, rng)))]);
	items.push(...recall);

	const known = knownUnits(course, index);
	// A written-register stage practises only its own words (they carry the written forms).
	const words = stage.written
		? stage.words
		: [
				...stage.words,
				...rng.sample(course.stages.slice(0, index).flatMap((s) => (s.written ? [] : s.words)), 3),
				...rng.sample(readableVocab(pack, known), 3)
			];
	const unique = words.filter((w, i) => words.findIndex((x) => x.r === w.r) === i);
	rng.shuffle(unique)
		.slice(0, 10)
		.forEach((w, i) => items.push(wordExercise(pack, w, unique, rng, i, !!stage.written)));
	return items.map((ex) => ({ ex }));
}
