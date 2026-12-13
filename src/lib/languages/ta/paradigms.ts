import type { ParadigmProvider } from '#lib/core/types.ts';
import { conjugate, conjugateWritten, englishFor, NON_FINITE, PERSONS, PRONOUN, TENSES, VERBS, verbById } from './grammar/verbs.ts';
import { CASES, NOUNS, nounById, numberWord, PRONOUNS } from './grammar/nouns.ts';

export const paradigms: ParadigmProvider[] = [
	{
		id: 'verbs',
		title: 'Verb conjugator',
		description: 'Every tense of a verb in spoken Tamil, with written Tamil underneath.',
		lemmas: VERBS.map((v) => ({ id: v.id, label: v.id, en: v.en[0] })),
		build(id) {
			const v = verbById(id);
			return {
				title: v.id,
				subtitle: `to ${v.en[0]} · past stem ${v.past}- · participle ${v.vp}`,
				sections: [
					...TENSES.map((t) => ({
						title: t.label,
						note: t.note,
						rows: PERSONS.map((p) => {
							const w = conjugateWritten(v, t.id, p);
							return {
								label: PRONOUN[p].label,
								form: { r: `${PRONOUN[p].r} ${conjugate(v, t.id, p)}`, en: englishFor(v, t.id, p), formal: w ? `${PRONOUN[p].formal} ${w}` : undefined }
							};
						})
					})),
					{ title: 'Commands, modals and joining forms', note: 'These don’t change for person.', rows: NON_FINITE.map((f) => ({ label: f.label, form: { r: f.form(v), en: f.en(v), note: f.note } })) }
				]
			};
		}
	},
	{
		id: 'nouns',
		title: 'Noun cases',
		description: 'Case forms of common nouns, spoken and written.',
		lemmas: NOUNS.map((n) => ({ id: n.id, label: n.id, en: n.en })),
		build(id) {
			const n = nounById(id);
			return {
				title: n.id,
				subtitle: n.en,
				sections: [
					{
						title: 'Cases',
						rows: CASES.map((c) => ({
							label: `${c.label} — ${c.en}`,
							form: { r: n.spoken[c.id], en: c.note, formal: n.written[c.id] !== n.spoken[c.id] ? n.written[c.id] : undefined }
						}))
					}
				]
			};
		}
	},
	{
		id: 'pronouns',
		title: 'Pronouns',
		description: 'I / me / to me / my / by me — for every person.',
		lemmas: PRONOUNS.map((p) => ({ id: p.id, label: p.id, en: p.en })),
		build(id) {
			const p = PRONOUNS.find((x) => x.id === id)!;
			return {
				title: p.id,
				subtitle: p.en,
				sections: [
					{
						title: 'Forms',
						rows: [
							...p.enCases.map((en, i) => ({ label: en, form: { r: p.spoken[i], en, formal: p.written[i] !== p.spoken[i] ? p.written[i] : undefined } })),
							{ label: 'by (used with “can”)', form: { r: p.by, en: `by ${p.enCases[1]}` } }
						]
					}
				]
			};
		}
	},
	{
		id: 'numbers',
		title: 'Numbers',
		description: 'Spoken number words.',
		lemmas: [
			{ id: '1-20', label: '1–20', en: 'the basics' },
			{ id: '21-50', label: '21–50', en: '' },
			{ id: '51-100', label: '51–100', en: '' }
		],
		build(id) {
			const [a, b] = id.split('-').map(Number);
			return {
				title: id,
				sections: [{ title: 'Numbers', rows: Array.from({ length: b - a + 1 }, (_, i) => a + i).map((n) => ({ label: String(n), form: { r: numberWord(n), en: String(n) } })) }]
			};
		}
	}
];
