import type { ParadigmProvider } from '#lib/core/types.ts';
import { conjugate, conjugateWritten, englishFor, NON_FINITE, PERSONS, PRONOUN, TENSES, VERBS, verbById } from './grammar/verbs';
import { CASES, decline, NOUNS, nounById, numberWord, PRONOUNS } from './grammar/nouns';

export const paradigms: ParadigmProvider[] = [
	{
		id: 'verbs',
		title: 'Verb conjugator',
		description: 'Every tense and form of a verb, spoken first with the written standard underneath.',
		lemmas: VERBS.map((v) => ({ id: v.id, label: v.id, en: v.en[0] })),
		build(id) {
			const v = verbById(id);
			return {
				title: v.id,
				subtitle: `to ${v.en[0]} · past stem ${v.past}- · participle ${v.cp}`,
				sections: [
					...TENSES.map((t) => ({
						title: t.label,
						note: t.note,
						rows: PERSONS.map((p) => {
							const written = conjugateWritten(v, t.id, p);
							return {
								label: PRONOUN[p].label,
								form: {
									r: `${PRONOUN[p].r} ${conjugate(v, t.id, p)}`,
									en: englishFor(v, t.id, p),
									formal: written ? `${PRONOUN[p].formal} ${written}` : undefined
								}
							};
						})
					})),
					{
						title: 'Commands, modals and joining forms',
						note: 'These don’t change for person.',
						rows: NON_FINITE.map((f) => ({ label: f.label, form: { r: f.form(v), en: f.en(v), note: f.note } }))
					}
				]
			};
		}
	},
	{
		id: 'nouns',
		title: 'Noun cases',
		description: 'Case endings for common nouns of each type.',
		lemmas: NOUNS.map((n) => ({ id: n.id, label: n.id, en: n.en })),
		build(id) {
			const n = nounById(id);
			const { spoken, written } = decline(n);
			return {
				title: n.id,
				subtitle: n.en + (n.pl ? ` · plural ${n.pl}` : ''),
				sections: [
					{
						title: 'Cases',
						rows: CASES.map((c) => ({
							label: `${c.label} — ${c.en}`,
							form: { r: spoken[c.id], en: c.note, formal: written[c.id] !== spoken[c.id] ? written[c.id] : undefined }
						}))
					}
				]
			};
		}
	},
	{
		id: 'pronouns',
		title: 'Pronouns',
		description: 'I / me / to me / my — for every person.',
		lemmas: PRONOUNS.map((p) => ({ id: p.id, label: p.id, en: p.en })),
		build(id) {
			const p = PRONOUNS.find((x) => x.id === id)!;
			const keys = ['nom', 'acc', 'dat', 'gen'] as const;
			return {
				title: p.id,
				subtitle: p.en,
				sections: [
					{
						title: 'Forms',
						rows: keys.map((k, i) => ({
							label: p.enCases[i],
							form: { r: p.spoken[k], en: p.enCases[i], formal: p.written[k] !== p.spoken[k] ? p.written[k] : undefined }
						}))
					}
				]
			};
		}
	},
	{
		id: 'numbers',
		title: 'Numbers',
		description: 'Number words, with the patterns for building tens.',
		lemmas: [
			{ id: '1-20', label: '1–20', en: 'the basics' },
			{ id: '21-50', label: '21–50', en: '' },
			{ id: '51-100', label: '51–100', en: '' },
			{ id: 'big', label: 'Hundreds', en: 'prices' }
		],
		build(id) {
			const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
			const nums =
				id === '1-20' ? range(1, 20) : id === '21-50' ? range(21, 50) : id === '51-100' ? range(51, 100) : [100, 150, 200, 250, 300, 500, 750, 999];
			return {
				title: id,
				sections: [{ title: 'Numbers', rows: nums.map((n) => ({ label: String(n), form: { r: numberWord(n), en: String(n) } })) }]
			};
		}
	}
];
