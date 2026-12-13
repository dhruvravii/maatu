import { describe, expect, it } from 'vitest';
import { validatePack } from '#lib/core/validate.ts';
import { languages } from './index';

describe.each(languages.map((l) => [l.code, l] as const))('%s content', (_code, pack) => {
	it('passes validation', () => {
		expect(validatePack(pack)).toEqual([]);
	});
	it('has substantial content', () => {
		const exercises = pack.units.flatMap((u) => u.lessons.flatMap((l) => l.exercises));
		expect(pack.units.length).toBeGreaterThanOrEqual(10);
		expect(exercises.length).toBeGreaterThanOrEqual(250);
	});
});
