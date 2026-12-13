/** Spaced repetition (SM-2 variant). Pure functions; persistence lives in progress.svelte.ts. */

export interface Card {
	id: string;
	ease: number;
	/** Interval in days. */
	interval: number;
	reps: number;
	lapses: number;
	due: number;
}

const DAY = 86_400_000;

export function newCard(id: string, now = Date.now()): Card {
	return { id, ease: 2.5, interval: 0, reps: 0, lapses: 0, due: now };
}

/** quality: 0 = forgot, 1 = hard (close / slow), 2 = good. */
export function review(card: Card, quality: 0 | 1 | 2, now = Date.now()): Card {
	if (quality === 0) {
		return {
			...card,
			reps: 0,
			lapses: card.lapses + 1,
			ease: Math.max(1.3, card.ease - 0.2),
			interval: 0,
			// Show again in ten minutes.
			due: now + DAY / 144
		};
	}
	const reps = card.reps + 1;
	const ease = Math.max(1.3, card.ease + (quality === 2 ? 0.05 : -0.15));
	const interval =
		reps === 1 ? 1 : reps === 2 ? (quality === 2 ? 3 : 2) : Math.round(card.interval * (quality === 2 ? ease : 1.2));
	return { ...card, reps, ease, interval, due: now + interval * DAY };
}

export function isDue(card: Card, now = Date.now()): boolean {
	return card.due <= now;
}
