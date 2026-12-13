import type { Rng } from './types';

/** Small seeded PRNG (mulberry32) so generated drills are reproducible in tests. */
export function createRng(seed = Date.now()): Rng {
	let s = seed >>> 0;
	const next = () => {
		s = (s + 0x6d2b79f5) >>> 0;
		let t = s;
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
	const int = (max: number) => Math.floor(next() * max);
	const shuffle = <T>(items: readonly T[]) => {
		const a = [...items];
		for (let i = a.length - 1; i > 0; i--) {
			const j = int(i + 1);
			[a[i], a[j]] = [a[j], a[i]];
		}
		return a;
	};
	return {
		next,
		int,
		pick: (items) => items[int(items.length)],
		shuffle,
		sample: (items, n) => shuffle(items).slice(0, n)
	};
}
