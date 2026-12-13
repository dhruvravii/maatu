import type { DrillGenerator, Exercise, Phrase, Rng } from '#lib/core/types.ts';
import {
	conjugate,
	conjugateWritten,
	englishFor,
	NON_FINITE,
	PERSONS,
	PRONOUN,
	TENSES,
	VERBS,
	type Person,
	type Tense,
	type Verb
} from './grammar/verbs';
import { CASES, decline, NOUNS, numberWord, PRONOUNS, type Case } from './grammar/nouns';

const personalVerbs = VERBS.filter((v) => !v.impersonal);
const tenseLabel = (t: Tense) => TENSES.find((x) => x.id === t)!.label;

function sentence(v: Verb, t: Tense, p: Person): Phrase {
	const form = conjugate(v, t, p);
	const written = conjugateWritten(v, t, p);
	return {
		r: `${PRONOUN[p].r} ${form}`,
		en: englishFor(v, t, p),
		alt: [form, `${PRONOUN[p].formal} ${form}`],
		formal: written ? `${PRONOUN[p].formal} ${written}` : undefined
	};
}

/** Wrong-but-plausible forms: same verb, other persons/tenses. */
function formDistractors(rng: Rng, v: Verb, t: Tense, p: Person, n = 3): string[] {
	const right = conjugate(v, t, p);
	const pool = new Set<string>();
	for (const q of PERSONS) pool.add(`${PRONOUN[p].r} ${conjugate(v, t, q)}`);
	for (const u of TENSES) pool.add(`${PRONOUN[p].r} ${conjugate(v, u.id, p)}`);
	pool.delete(`${PRONOUN[p].r} ${right}`);
	return rng.sample([...pool], n);
}

const tenseOption = {
	id: 'tense',
	label: 'Tenses',
	choices: TENSES.map((t) => ({ id: t.id, label: t.label }))
};

const pick = <T extends string>(selected: Record<string, string[]>, key: string, all: T[]): T[] => {
	const s = selected[key]?.filter((x) => (all as string[]).includes(x)) as T[] | undefined;
	return s?.length ? s : all;
};

export const drills: DrillGenerator[] = [
	{
		id: 'conjugation',
		title: 'Conjugation drill',
		description: 'English cue → say/type the Kannada verb form. Covers 24 verbs, 8 persons, 8 tenses.',
		options: [tenseOption],
		generate(rng, count, selected) {
			const tenses = pick(selected, 'tense', TENSES.map((t) => t.id));
			return Array.from({ length: count }, (): Exercise => {
				const v = rng.pick(personalVerbs);
				const t = rng.pick(tenses);
				const p = rng.pick(PERSONS);
				const q = sentence(v, t, p);
				const hint = `${v.id} (${v.en[0]}) · ${tenseLabel(t)}`;
				const explain = TENSES.find((x) => x.id === t)!.note;
				return rng.next() < 0.65
					? { kind: 'type', dir: 'to-target', q, hint, explain }
					: { kind: 'mcq', dir: 'to-target', q, distractors: formDistractors(rng, v, t, p), hint, explain };
			});
		}
	},
	{
		id: 'tense-shift',
		title: 'Change the tense',
		description: 'Take a sentence and move it into another tense — the core speaking skill.',
		options: [tenseOption],
		generate(rng, count, selected) {
			const tenses = pick(selected, 'tense', TENSES.map((t) => t.id));
			return Array.from({ length: count }, (): Exercise => {
				const v = rng.pick(personalVerbs);
				const p = rng.pick(PERSONS);
				const to = rng.pick(tenses);
				const from = rng.pick(TENSES.filter((t) => t.id !== to)).id;
				return {
					kind: 'transform',
					from: sentence(v, from, p),
					to: sentence(v, to, p),
					task: `Change to: ${tenseLabel(to)}`,
					distractors: rng.next() < 0.5 ? formDistractors(rng, v, to, p) : undefined,
					explain: TENSES.find((x) => x.id === to)!.note
				};
			});
		}
	},
	{
		id: 'negation',
		title: 'Make it negative',
		description: 'alla vs illa, -lla vs -lilla: turn statements into negatives.',
		generate(rng, count) {
			const pairs: [Tense, Tense][] = [
				['nonpast', 'negNonpast'],
				['past', 'negPast'],
				['continuous', 'negContinuous']
			];
			return Array.from({ length: count }, (): Exercise => {
				const v = rng.pick(personalVerbs);
				const p = rng.pick(PERSONS);
				const [a, b] = rng.pick(pairs);
				return {
					kind: 'transform',
					from: sentence(v, a, p),
					to: sentence(v, b, p),
					task: 'Make it negative',
					distractors: rng.next() < 0.5 ? formDistractors(rng, v, b, p) : undefined,
					explain: TENSES.find((x) => x.id === b)!.note
				};
			});
		}
	},
	{
		id: 'modals',
		title: 'Must, may, can, don’t',
		description: 'beeku, bahudu, -kke aagatte / aagalla, beeDa — plus polite vs informal commands.',
		generate(rng, count) {
			const ids = ['imp', 'polite', 'hort', 'proh', 'prohPolite', 'must', 'may', 'can', 'cannot'];
			return Array.from({ length: count }, (): Exercise => {
				const v = rng.pick(personalVerbs);
				const id = rng.pick(ids);
				const f = NON_FINITE.find((x) => x.id === id)!;
				const form = f.form(v);
				let q: Phrase;
				if (f.id === 'must' || f.id === 'may') {
					const p = rng.pick(['1s', '2p', '3p', '1p'] as Person[]);
					const en = `${capitalize(PRONOUN[p].en)} ${f.id === 'must' ? 'must' : 'may'} ${v.en[0]}`;
					q = { r: `${PRONOUN[p].r} ${form}`, en, alt: [form] };
				} else if (f.id === 'can' || f.id === 'cannot') {
					const pr = rng.pick(PRONOUNS.filter((x) => x.id !== 'adu'));
					const en = `${capitalize(pr.enCases[0])} ${f.id === 'can' ? 'can' : 'can’t'} ${v.en[0]}`;
					// Bengaluru speech prefers -oke (barooke), Mysuru -akke (barakke); accept both.
					const oke = form.replace(/akke /, 'ooke ');
					q = { r: `${pr.spoken.dat} ${form}`, en, alt: [form, `${pr.spoken.dat} ${oke}`, oke], note: 'Ability takes the dative: “to-me doing becomes”.' };
				} else {
					q = { r: form, en: f.en(v) };
				}
				const others = ids.filter((i) => i !== f.id).map((i) => NON_FINITE.find((x) => x.id === i)!.form(v));
				return rng.next() < 0.6
					? { kind: 'type', dir: 'to-target', q, hint: `${v.id} · ${f.label}`, explain: f.note }
					: {
							kind: 'mcq',
							dir: 'to-target',
							q,
							distractors: rng.sample(others, 3).map((o) => q.r.replace(form, o)),
							hint: v.id,
							explain: f.note
						};
			});
		}
	},
	{
		id: 'cases',
		title: 'Case endings',
		description: 'to / in / from / of / with — the endings that replace English prepositions.',
		generate(rng, count) {
			const usable: Case[] = ['acc', 'dat', 'gen', 'loc', 'abl', 'soc'];
			return Array.from({ length: count }, (): Exercise => {
				const n = rng.pick(NOUNS);
				const c = rng.pick(usable);
				const { spoken, written } = decline(n);
				const caseInfo = CASES.find((x) => x.id === c)!;
				const person = n.cls.startsWith('person');
				const en =
					c === 'loc' && person
						? `with / at ${n.en}’s (place)`
						: c === 'gen'
							? `${n.en}’s / of the ${n.en}`
							: c === 'acc'
								? `the ${n.en} (as object)`
								: `${caseInfo.en.split(' / ')[0]} the ${n.en}`;
				const q: Phrase = { r: spoken[c], en, formal: written[c] !== spoken[c] ? written[c] : undefined, alt: [written[c]] };
				const distractors = rng.sample(usable.filter((x) => x !== c).map((x) => spoken[x]), 3);
				return rng.next() < 0.5
					? { kind: 'type', dir: 'to-target', q, hint: `${n.id} · ${caseInfo.label}`, explain: caseInfo.note }
					: { kind: 'mcq', dir: 'to-target', q, distractors, hint: n.id, explain: caseInfo.note };
			});
		}
	},
	{
		id: 'pronouns',
		title: 'Pronoun forms',
		description: 'me, to me, my — nannanna, nange, nanna — for every pronoun.',
		generate(rng, count) {
			const keys = ['acc', 'dat', 'gen'] as const;
			return Array.from({ length: count }, (): Exercise => {
				const p = rng.pick(PRONOUNS);
				const k = rng.int(keys.length);
				const key = keys[k];
				const en = `${p.enCases[k + 1]}  (${p.en})`;
				const q: Phrase = { r: p.spoken[key], en, alt: [p.written[key]], formal: p.written[key] };
				const distractors = rng.sample(
					PRONOUNS.filter((o) => o !== p).map((o) => o.spoken[key]).concat(keys.filter((x) => x !== key).map((x) => p.spoken[x])),
					3
				);
				return rng.next() < 0.5
					? { kind: 'type', dir: 'to-target', q }
					: { kind: 'mcq', dir: 'to-target', q, distractors };
			});
		}
	},
	{
		id: 'dative-subjects',
		title: 'Feelings & knowing (dative subjects)',
		description: '“I’m hungry”, “I know”, “she likes” — said as “to-me hunger is”.',
		generate(rng, count) {
			const preds: { r: string; en: (s: string, third: boolean) => string }[] = [
				{ r: 'hasivu aagtide', en: (s, t) => `${s} ${t ? 'is' : s === 'I' ? 'am' : 'are'} hungry` },
				{ r: 'baayaarike aagtide', en: (s, t) => `${s} ${t ? 'is' : s === 'I' ? 'am' : 'are'} thirsty` },
				{ r: 'gottu', en: (s, t) => `${s} know${t ? 's' : ''}` },
				{ r: 'gottilla', en: (s, t) => `${s} ${t ? 'doesn’t' : 'don’t'} know` },
				{ r: 'kannaDa barutte', en: (s, t) => `${s} know${t ? 's' : ''} Kannada` },
				{ r: 'kannaDa baralla', en: (s, t) => `${s} ${t ? 'doesn’t' : 'don’t'} know Kannada` },
				{ r: 'kaafi iShTa', en: (s, t) => `${s} like${t ? 's' : ''} coffee` },
				{ r: 'tale nooyutte', en: (s, t) => `${s} ${t ? 'has' : 'have'} a headache` },
				{ r: 'nidde bartide', en: (s, t) => `${s} ${t ? 'is' : s === 'I' ? 'am' : 'are'} sleepy` },
				{ r: 'chaLi aagtide', en: (s, t) => `${s} ${t ? 'is' : s === 'I' ? 'am' : 'are'} cold` },
				{ r: 'samaya illa', en: (s, t) => `${s} ${t ? 'doesn’t' : 'don’t'} have time` },
				{ r: 'beeku', en: (s, t) => `${s} want${t ? 's' : ''} it` }
			];
			const subjects = PRONOUNS.filter((p) => p.id !== 'adu');
			return Array.from({ length: count }, (): Exercise => {
				const s = rng.pick(subjects);
				const pr = rng.pick(preds);
				const third = ['avnu', 'avLu'].includes(s.id);
				const subjEn = s.enCases[0] === 'I' ? 'I' : capitalize(s.enCases[0]);
				const q: Phrase = { r: `${s.spoken.dat} ${pr.r}`, en: pr.en(subjEn, third), formal: `${s.written.dat} ${pr.r}` };
				const wrongSubject = `${s.spoken.nom} ${pr.r}`;
				return rng.next() < 0.5
					? {
							kind: 'type',
							dir: 'to-target',
							q,
							explain: 'Feelings, knowledge, wants and abilities “come to” the person: the subject goes in the dative (-ge).'
						}
					: {
							kind: 'mcq',
							dir: 'to-target',
							q,
							distractors: [wrongSubject, ...rng.sample(subjects.filter((x) => x !== s).map((x) => `${x.spoken.dat} ${pr.r}`), 2)],
							explain: `Not “${wrongSubject}” — with these predicates the subject takes the dative.`
						};
			});
		}
	},
	{
		id: 'numbers',
		title: 'Numbers 1–100',
		description: 'Hear and say prices, times and phone numbers.',
		generate(rng, count) {
			return Array.from({ length: count }, (): Exercise => {
				const n = rng.next() < 0.4 ? 1 + rng.int(20) : 1 + rng.int(100);
				const q: Phrase = { r: numberWord(n), en: String(n) };
				const near = [...new Set([n + 1, n - 1, n + 10, n - 10, (n % 10) * 10 + Math.floor(n / 10)])]
					.filter((x) => x > 0 && x <= 100 && x !== n)
					.slice(0, 3);
				const roll = rng.next();
				if (roll < 0.35) return { kind: 'listen', q, distractors: near.map(String) };
				if (roll < 0.7) return { kind: 'type', dir: 'to-target', q };
				return { kind: 'mcq', dir: 'to-target', q, distractors: near.map(numberWord) };
			});
		}
	}
];

function capitalize(s: string) {
	return s[0].toUpperCase() + s.slice(1);
}

