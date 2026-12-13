import { isDue, newCard, review, type Card } from './srs';
import { load, save } from './storage';
import type { Phrase } from './types';

export interface LessonRecord {
	best: number;
	completedAt: number;
	runs: number;
}

export interface ProgressData {
	xp: number;
	/** ISO dates (YYYY-MM-DD) with any activity, newest last. */
	days: string[];
	lessons: Record<string, LessonRecord>;
	cards: Record<string, Card & { phrase: Phrase }>;
	drillsAnswered: number;
}

const empty = (): ProgressData => ({ xp: 0, days: [], lessons: {}, cards: {}, drillsAnswered: 0 });

const today = () => new Date().toLocaleDateString('en-CA');

/** Per-language progress, persisted to localStorage. One instance per language code. */
export class Progress {
	data: ProgressData = $state(empty());
	#key: string;

	constructor(code: string) {
		this.#key = `maatu:progress:${code}`;
		if (typeof localStorage !== 'undefined') this.data = load(this.#key, empty());
	}

	#save() {
		save(this.#key, $state.snapshot(this.data));
	}

	touch(xp: number) {
		this.data.xp += xp;
		const d = today();
		if (this.data.days.at(-1) !== d) this.data.days.push(d);
		this.#save();
	}

	get streak(): number {
		const days = new Set(this.data.days);
		let n = 0;
		const cursor = new Date();
		if (!days.has(today())) cursor.setDate(cursor.getDate() - 1);
		while (days.has(cursor.toLocaleDateString('en-CA'))) {
			n++;
			cursor.setDate(cursor.getDate() - 1);
		}
		return n;
	}

	completeLesson(id: string, accuracy: number) {
		const prev = this.data.lessons[id];
		this.data.lessons[id] = {
			best: Math.max(prev?.best ?? 0, accuracy),
			completedAt: Date.now(),
			runs: (prev?.runs ?? 0) + 1
		};
		this.#save();
	}

	addCards(phrases: { id: string; phrase: Phrase }[]) {
		for (const { id, phrase } of phrases) {
			if (!this.data.cards[id]) this.data.cards[id] = { ...newCard(id), phrase };
		}
		this.#save();
	}

	grade(id: string, quality: 0 | 1 | 2) {
		const c = this.data.cards[id];
		if (!c) return;
		this.data.cards[id] = { ...review(c, quality), phrase: c.phrase };
		this.#save();
	}

	countDrill() {
		this.data.drillsAnswered++;
	}

	get due(): (Card & { phrase: Phrase })[] {
		const now = Date.now();
		return Object.values(this.data.cards)
			.filter((c) => isDue(c, now))
			.sort((a, b) => a.due - b.due);
	}

	reset() {
		this.data = empty();
		this.#save();
	}
}

const instances = new Map<string, Progress>();
export function progressFor(code: string): Progress {
	let p = instances.get(code);
	if (!p) instances.set(code, (p = new Progress(code)));
	return p;
}
