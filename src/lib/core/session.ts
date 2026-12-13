import { isReadable, nativeOf } from './reading.ts';
import type { Card } from './srs.ts';
import type { Exercise, LanguagePack, Lesson, Phrase, Rng } from './types.ts';

/** An exercise in a running session, optionally tied to an SRS card. */
export interface SessionItem {
	ex: Exercise;
	cardId?: string;
}

export const cardId = (pack: LanguagePack, ph: Phrase) =>
	ph.letter ? `${pack.code}:letter:${ph.n ?? ph.r}` : `${pack.code}:${pack.script.strictKey(ph.r)}`;

/**
 * A lesson session = the authored exercises, plus speaking/listening practice auto-generated
 * from the lesson vocabulary. Order: introduce (match), practise, then produce (speak).
 */
export function lessonSession(pack: LanguagePack, lesson: Lesson, rng: Rng): SessionItem[] {
	const authored = lesson.exercises;
	const vocab = lesson.vocab.filter((v) => !v.r.includes('…') && !v.r.startsWith('-'));
	const extra: Exercise[] = [];
	const sample = rng.sample(vocab, Math.min(4, vocab.length));
	if (sample.length >= 3) extra.push({ kind: 'match', pairs: sample });
	for (const v of rng.sample(vocab, Math.min(2, vocab.length))) {
		const others = vocab.filter((o) => o !== v).map((o) => o.en);
		if (others.length >= 2) extra.push({ kind: 'listen', q: v, distractors: rng.sample(others, 3) });
	}
	const [first, ...rest] = authored;
	const body: Exercise[] = rng.shuffle([...rest.filter((e) => e.kind !== 'speak'), ...extra.slice(1)]);
	const speaking = authored.filter((e) => e.kind === 'speak');
	return [first, ...(extra[0] ? [extra[0]] : []), ...body, ...speaking]
		.filter(Boolean)
		.map((ex) => ({ ex }));
}

/**
 * Turn due SRS cards into varied exercises: recognise by ear, recall in speech or writing.
 * With `known` (letters the learner can read), readable cards are sometimes shown in script only.
 */
export function reviewSession(
	pack: LanguagePack,
	cards: (Card & { phrase: Phrase })[],
	rng: Rng,
	limit: number,
	known?: Set<string>
): SessionItem[] {
	const pool = cards.slice(0, limit);
	const words = cards.filter((c) => !c.phrase.letter);
	const letters = cards.filter((c) => c.phrase.letter);
	const allEn = words.map((c) => c.phrase.en);
	return pool.map((c) => {
		const q = c.phrase;
		if (q.letter) {
			const glyph = q.n ?? q.r;
			const others = letters.filter((o) => o.phrase.r !== q.r && (o.phrase.n ?? o.phrase.r) !== glyph);
			const toSound = rng.next() < 0.5;
			const ex: Exercise = {
				kind: 'letter',
				glyph,
				roman: q.r,
				dir: toSound ? 'to-sound' : 'to-glyph',
				distractors: rng.sample(others.map((o) => (toSound ? o.phrase.r : (o.phrase.n ?? o.phrase.r))), 3),
				explain: q.en
			};
			return { ex, cardId: c.id };
		}
		const others = rng.sample(allEn.filter((e) => e !== q.en), 3);
		const roll = rng.next();
		let ex: Exercise;
		const readable = known && isReadable(nativeOf(pack, q), known);
		// Weaker cards get recognition; stronger ones must be produced.
		if (readable && roll < 0.3) ex = others.length >= 2 ? { kind: 'read', q, mode: 'meaning', distractors: others } : { kind: 'read', q, mode: 'transcribe' };
		else if (c.reps < 1 && others.length >= 2) ex = { kind: 'listen', q, distractors: others };
		else if (roll < 0.45) ex = { kind: 'type', dir: 'to-target', q };
		else if (roll < 0.65) ex = { kind: 'speak', q, recall: true };
		else if (roll < 0.85 && others.length >= 2) ex = { kind: 'mcq', dir: 'to-en', q, distractors: others };
		else ex = { kind: 'type', dir: 'to-en', q };
		return { ex, cardId: c.id };
	});
}

export function drillSession(exercises: Exercise[]): SessionItem[] {
	return exercises.map((ex) => ({ ex }));
}
