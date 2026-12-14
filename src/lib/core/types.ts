/**
 * Language-agnostic contracts. Everything under `core/` and `components/` only talks to a
 * language through these types, so adding a language means writing a new `LanguagePack`
 * under `src/lib/languages/<code>/` and registering it in `languages/index.ts`.
 */

/** A unit of target-language text. `r` (romanized) is the authored source of truth. */
export interface Phrase {
	/** Romanized, in the pack's authoring scheme (e.g. "nange kannaDa swalpa barutte"). */
	r: string;
	/** English meaning. */
	en: string;
	/** Native-script override; normally derived from `r` via `ScriptSystem.toNative`. */
	n?: string;
	/** Word-for-word gloss, shown on demand ("to-me Kannada a-little comes"). */
	lit?: string;
	/** Formal / written-register equivalent, when it differs from the spoken form. */
	formal?: string;
	/** Usage note. */
	note?: string;
	/** Alternative romanized answers accepted when typing. */
	alt?: string[];
	/** Alternative English answers accepted when translating into English. */
	altEn?: string[];
	/** Optional recorded audio (path under static/). Falls back to TTS when absent. */
	audio?: string;
	/** This phrase is a single script letter (spaced-repetition cards for the reading course). */
	letter?: boolean;
}

export interface VocabItem extends Phrase {
	pos?: 'noun' | 'verb' | 'adj' | 'adv' | 'pron' | 'num' | 'phrase' | 'particle' | 'question' | 'postp';
}

// ---------------------------------------------------------------------------
// Grammar notes: a tiny block format so content stays data, not markup.
// Inline text supports **bold**, *italic* and {{roman}} (rendered as a target-language chip).
// ---------------------------------------------------------------------------

export type GrammarBlock =
	| { type: 'h'; text: string }
	| { type: 'p'; text: string }
	| { type: 'tip'; text: string }
	| { type: 'examples'; items: Phrase[] }
	| { type: 'table'; caption?: string; head: string[]; rows: string[][]; romanCols?: number[] }
	| { type: 'list'; items: string[] };

// ---------------------------------------------------------------------------
// Exercises
// ---------------------------------------------------------------------------

/** to-en: show target, answer in English. to-target: show English, answer in target. */
export type Direction = 'to-en' | 'to-target';

interface ExerciseBase {
	/** Shown after answering; use it to teach *why*, not just what. */
	explain?: string;
	/** Short instruction override ("Make it negative"). */
	instruction?: string;
	/** Small cue under the prompt ("hoogu · past"). */
	hint?: string;
}

export type Exercise = ExerciseBase &
	(
		| { kind: 'mcq'; dir: Direction; q: Phrase; distractors: string[] }
		| { kind: 'type'; dir: Direction; q: Phrase; accept?: string[] }
		| { kind: 'build'; q: Phrase; extra?: string[] }
		| { kind: 'listen'; q: Phrase; distractors?: string[]; mode?: 'meaning' | 'transcribe' }
		| { kind: 'speak'; q: Phrase; /** Hide the target text until revealed: say it from the English. */ recall?: boolean }
		| { kind: 'match'; pairs: Phrase[] }
		| {
				kind: 'fill';
				/** Romanized sentence with exactly one "___". */
				text: string;
				answer: string;
				options: string[];
				en: string;
		  }
		| { kind: 'transform'; from: Phrase; to: Phrase; task: string; distractors?: string[] }
		| { kind: 'dialogue'; title: string; setting?: string; lines: DialogueLine[] }
		// Reading exercises: the prompt is native script only.
		| {
				kind: 'letter';
				glyph: string;
				roman: string;
				/** to-sound: see the glyph, pick its sound. to-glyph: hear/see the sound, pick the glyph. */
				dir: 'to-sound' | 'to-glyph';
				/** Other glyphs (to-glyph) or romanizations (to-sound). */
				distractors: string[];
		  }
		| {
				kind: 'read';
				q: Phrase;
				/** meaning: pick the English. transcribe: type how it sounds. */
				mode: 'meaning' | 'transcribe';
				distractors?: string[];
				/** Read the written/formal form (`q.formal`) instead of the spoken one. */
				written?: boolean;
		  }
		| { kind: 'spell'; q: Phrase; /** Extra grapheme tiles to choose from. */ extra?: string[] }
	);

export interface DialogueLine {
	speaker: string;
	p: Phrase;
	/** Learner's turn: they pick the right line from `options` (romanized), then say it aloud. */
	you?: boolean;
	options?: string[];
}

export type ExerciseKind = Exercise['kind'];

export type Dialogue = Extract<Exercise, { kind: 'dialogue' }>;

/** A conversation for the practice library. */
export interface Conversation {
	id: string;
	/** Grouping on the library page ("Out and about", "Film-style"…). */
	theme: string;
	level: 1 | 2 | 3;
	dialogue: Dialogue;
	/** Short attributions for quoted film lines, shown with the scene. */
	credits?: string[];
}

// ---------------------------------------------------------------------------
// Curriculum
// ---------------------------------------------------------------------------

export interface Lesson {
	id: string;
	title: string;
	/** Phrases worth remembering long-term; they become spaced-repetition cards. */
	vocab: VocabItem[];
	exercises: Exercise[];
}

export interface Unit {
	id: string;
	title: string;
	subtitle: string;
	/** Which textbook chapters / resources this unit draws on (ids into `LanguagePack.resources`). */
	sources?: { resource: string; where: string }[];
	/** The grammar explanation, read before practicing. */
	notes: GrammarBlock[];
	/** A model conversation showing the unit's grammar in use. */
	dialogue?: Extract<Exercise, { kind: 'dialogue' }>;
	lessons: Lesson[];
	/** Ids of drill generators especially relevant to this unit. */
	drills?: string[];
}

// ---------------------------------------------------------------------------
// Generated practice and reference tables
// ---------------------------------------------------------------------------

export interface Rng {
	next(): number;
	int(maxExclusive: number): number;
	pick<T>(items: readonly T[]): T;
	shuffle<T>(items: readonly T[]): T[];
	sample<T>(items: readonly T[], n: number): T[];
}

/** Produces unlimited exercises from grammar rules (e.g. conjugation drills). */
export interface DrillGenerator {
	id: string;
	title: string;
	description: string;
	/** Short option groups the learner can narrow by (e.g. tenses). */
	options?: { id: string; label: string; choices: { id: string; label: string }[] }[];
	generate(rng: Rng, count: number, selected: Record<string, string[]>): Exercise[];
}

/** A reference table such as a verb conjugation or noun declension. */
export interface Paradigm {
	title: string;
	subtitle?: string;
	sections: {
		title: string;
		note?: string;
		rows: { label: string; form: Phrase }[];
	}[];
}

export interface ParadigmProvider {
	id: string;
	title: string;
	description: string;
	lemmas: { id: string; label: string; en: string }[];
	build(lemmaId: string): Paradigm;
}

// ---------------------------------------------------------------------------
// Script handling
// ---------------------------------------------------------------------------

export interface RomanStyle {
	id: string;
	label: string;
	example: string;
}

export interface ScriptSystem {
	/** Native script name, e.g. "Kannada". */
	name: string;
	/** Romanized (authoring scheme) to native script. */
	toNative(roman: string): string;
	/** Native script back to the authoring scheme (used to grade speech recognition). */
	toRoman(native: string): string;
	/** Display styles for romanization; the first is the authoring scheme itself. */
	romanStyles: RomanStyle[];
	formatRoman(roman: string, style: string): string;
	/** Exact-match key for answers (case, spacing and punctuation insensitive). */
	strictKey(roman: string): string;
	/** Forgiving key: collapses distinctions learners commonly miss when typing (length, retroflex). */
	looseKey(roman: string): string;
	/** Returns a problem description if `roman` isn't valid in the authoring scheme. */
	checkRoman?(roman: string): string | undefined;
	/** Hint text shown under typed-answer boxes. */
	typingHint: string;
	/** Optional native-script pronunciation guide. */
	alphabet?: { title: string; rows: { native: string; roman: string; hint: string }[] }[];
}

// ---------------------------------------------------------------------------
// Reading course (optional per pack)
// ---------------------------------------------------------------------------

export interface ReadingLetter {
	/** What is shown, e.g. "க" or a vowel sign on a carrier "கா". */
	glyph: string;
	roman: string;
	hint: string;
	/** Code points this item unlocks for reading (defaults to those of `glyph`). */
	unlocks?: string;
	example?: Phrase;
}

export interface ReadingStage {
	id: string;
	title: string;
	subtitle: string;
	notes: GrammarBlock[];
	letters: ReadingLetter[];
	/** Practice words; each must be readable with the letters of this and earlier stages. */
	words: Phrase[];
	/** The stage practises the written/formal register (signs, notices): read `formal`. */
	written?: boolean;
}

export interface ReadingCourse {
	intro: GrammarBlock[];
	stages: ReadingStage[];
}

export interface SpeechFallback {
	lang: string;
	label: string;
	convert(native: string): string;
	/** Preferred when present: convert from the romanization (keeps information the script drops). */
	convertRoman?(roman: string): string;
}

export interface Resource {
	id: string;
	title: string;
	author: string;
	kind: 'textbook' | 'reference' | 'course' | 'app' | 'website' | 'dictionary' | 'media';
	year?: string;
	url?: string;
	why: string;
}

export interface LanguagePack {
	code: string;
	name: string;
	nativeName: string;
	/** BCP-47 tag for speech synthesis and recognition. */
	speechLang: string;
	/** Used when the device has no voice for `speechLang`. */
	speechFallback?: SpeechFallback;
	tagline: string;
	/** Short note on which register/dialect the course teaches. */
	register: string;
	script: ScriptSystem;
	units: Unit[];
	drills: DrillGenerator[];
	paradigms: ParadigmProvider[];
	resources: Resource[];
	/** Phrasebook sections for quick lookup (survival phrases). */
	phrasebook?: { title: string; items: Phrase[] }[];
	/** A script-reading course alongside the spoken course. */
	reading?: ReadingCourse;
	/** Extra role-play conversations (unit dialogues are added to the library automatically). */
	conversations?: Conversation[];
}
