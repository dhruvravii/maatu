/** Terse constructors so unit files read like content, not object literals. */
import type { DialogueLine, Exercise, GrammarBlock, Phrase, VocabItem } from '#lib/core/types.ts';

type Extra = { explain?: string; hint?: string; instruction?: string };

export const p = (r: string, en: string, extra: Partial<Phrase> = {}): Phrase => ({ r, en, ...extra });
export const w = (r: string, en: string, pos?: VocabItem['pos'], extra: Partial<VocabItem> = {}): VocabItem => ({ r, en, pos, ...extra });

/** Show Kannada, pick the English meaning. */
export const meaning = (q: Phrase, distractors: string[], x: Extra = {}): Exercise => ({ kind: 'mcq', dir: 'to-en', q, distractors, ...x });
/** Show English, pick the Kannada. */
export const choose = (q: Phrase, distractors: string[], x: Extra = {}): Exercise => ({ kind: 'mcq', dir: 'to-target', q, distractors, ...x });
/** Show English, type the Kannada. */
export const say = (q: Phrase, x: Extra = {}): Exercise => ({ kind: 'type', dir: 'to-target', q, ...x });
/** Show Kannada, type the English. */
export const translate = (q: Phrase, x: Extra = {}): Exercise => ({ kind: 'type', dir: 'to-en', q, ...x });
/** Assemble the Kannada sentence from word tiles. */
export const build = (q: Phrase, extra: string[] = [], x: Extra = {}): Exercise => ({ kind: 'build', q, extra, ...x });
/** Hear it, pick the meaning. */
export const listen = (q: Phrase, distractors: string[], x: Extra = {}): Exercise => ({ kind: 'listen', q, distractors, ...x });
/** Hear it, type what you heard. */
export const dictate = (q: Phrase, x: Extra = {}): Exercise => ({ kind: 'listen', q, mode: 'transcribe', ...x });
/** Say it aloud (speech recognition, or shadow + self-check). */
export const speak = (q: Phrase, x: Extra = {}): Exercise => ({ kind: 'speak', q, ...x });
export const match = (...pairs: Phrase[]): Exercise => ({ kind: 'match', pairs });
/** `text` contains ___ ; the first option is NOT assumed correct — `answer` is. */
export const fill = (text: string, answer: string, options: string[], en: string, x: Extra = {}): Exercise => ({
	kind: 'fill',
	text,
	answer,
	options,
	en,
	...x
});
export const transform = (task: string, from: Phrase, to: Phrase, distractors?: string[], x: Extra = {}): Exercise => ({
	kind: 'transform',
	task,
	from,
	to,
	distractors,
	...x
});

export const line = (speaker: string, r: string, en: string, extra: Partial<Phrase> = {}): DialogueLine => ({
	speaker,
	p: { r, en, ...extra }
});
/** The learner's turn: pick the right reply from `wrong` + the real line, then say it. */
export const you = (r: string, en: string, wrong: string[], extra: Partial<Phrase> = {}): DialogueLine => ({
	speaker: 'You',
	p: { r, en, ...extra },
	you: true,
	options: wrong
});
export const dialogue = (title: string, setting: string, ...lines: DialogueLine[]): Extract<Exercise, { kind: 'dialogue' }> => ({
	kind: 'dialogue',
	title,
	setting,
	lines
});

export const h = (text: string): GrammarBlock => ({ type: 'h', text });
export const para = (text: string): GrammarBlock => ({ type: 'p', text });
export const tip = (text: string): GrammarBlock => ({ type: 'tip', text });
export const ex = (...items: Phrase[]): GrammarBlock => ({ type: 'examples', items });
export const list = (...items: string[]): GrammarBlock => ({ type: 'list', items });
export const table = (head: string[], rows: string[][], romanCols: number[] = [], caption?: string): GrammarBlock => ({
	type: 'table',
	head,
	rows,
	romanCols,
	caption
});
