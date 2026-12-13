import type { DrillGenerator, Exercise, Phrase, Rng } from '#lib/core/types.ts';
import { conjugate, conjugateWritten, englishFor, NON_FINITE, PERSONS, PRONOUN, TENSES, VERBS, type Person, type Tense, type Verb } from './grammar/verbs.ts';
import { CASES, NOUNS, numberWord, PRONOUNS, type Case } from './grammar/nouns.ts';

const tenseLabel = (t: Tense) => TENSES.find((x) => x.id === t)!.label;
const tenseNote = (t: Tense) => TENSES.find((x) => x.id === t)!.note;
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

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

function distractors(rng: Rng, v: Verb, t: Tense, p: Person, n = 3): string[] {
	const right = `${PRONOUN[p].r} ${conjugate(v, t, p)}`;
	const pool = new Set<string>();
	for (const q of PERSONS) pool.add(`${PRONOUN[p].r} ${conjugate(v, t, q)}`);
	for (const u of TENSES) pool.add(`${PRONOUN[p].r} ${conjugate(v, u.id, p)}`);
	pool.delete(right);
	return rng.sample([...pool], n);
}

const tenseOption = { id: 'tense', label: 'Tenses', choices: TENSES.map((t) => ({ id: t.id, label: t.label })) };
const pick = <T extends string>(selected: Record<string, string[]>, key: string, all: T[]): T[] => {
	const s = selected[key]?.filter((x) => (all as string[]).includes(x)) as T[] | undefined;
	return s?.length ? s : all;
};

export const drills: DrillGenerator[] = [
	{
		id: 'conjugation',
		title: 'Conjugation drill',
		description: 'English cue → the spoken Tamil verb form. 17 verbs, 8 persons, 7 tenses.',
		options: [tenseOption],
		generate(rng, count, selected) {
			const tenses = pick(selected, 'tense', TENSES.map((t) => t.id));
			return Array.from({ length: count }, (): Exercise => {
				const v = rng.pick(VERBS);
				const t = rng.pick(tenses);
				const p = rng.pick(PERSONS);
				const q = sentence(v, t, p);
				const hint = `${v.id} (${v.en[0]}) · ${tenseLabel(t)}`;
				return rng.next() < 0.65
					? { kind: 'type', dir: 'to-target', q, hint, explain: tenseNote(t) }
					: { kind: 'mcq', dir: 'to-target', q, distractors: distractors(rng, v, t, p), hint, explain: tenseNote(t) };
			});
		}
	},
	{
		id: 'tense-shift',
		title: 'Change the tense',
		description: 'Move a sentence between present, past, future and the negatives.',
		options: [tenseOption],
		generate(rng, count, selected) {
			const tenses = pick(selected, 'tense', TENSES.map((t) => t.id));
			return Array.from({ length: count }, (): Exercise => {
				const v = rng.pick(VERBS);
				const p = rng.pick(PERSONS);
				const to = rng.pick(tenses);
				const from = rng.pick(TENSES.filter((t) => t.id !== to)).id;
				return {
					kind: 'transform',
					from: sentence(v, from, p),
					to: sentence(v, to, p),
					task: `Change to: ${tenseLabel(to)}`,
					distractors: rng.next() < 0.5 ? distractors(rng, v, to, p) : undefined,
					explain: tenseNote(to)
				};
			});
		}
	},
	{
		id: 'negation',
		title: 'Make it negative',
		description: '-la for “didn’t / not now”, maaTTeen for “won’t”.',
		generate(rng, count) {
			const pairs: [Tense, Tense][] = [
				['past', 'negPast'],
				['present', 'negPast'],
				['future', 'negFuture']
			];
			return Array.from({ length: count }, (): Exercise => {
				const v = rng.pick(VERBS);
				const p = rng.pick(PERSONS);
				const [a, b] = rng.pick(pairs);
				return {
					kind: 'transform',
					from: sentence(v, a, p),
					to: sentence(v, b, p),
					task: 'Make it negative',
					distractors: rng.next() < 0.5 ? distractors(rng, v, b, p) : undefined,
					explain: tenseNote(b)
				};
			});
		}
	},
	{
		id: 'modals',
		title: 'Must, may, can, don’t',
		description: '-Num, -laam, muDiyum / muDiyaadhu, veeNDaam, and polite -nga commands.',
		generate(rng, count) {
			const ids = ['imp', 'polite', 'hort', 'proh', 'prohPolite', 'must', 'needNot', 'can', 'cannot'];
			return Array.from({ length: count }, (): Exercise => {
				const v = rng.pick(VERBS);
				const id = rng.pick(ids);
				const f = NON_FINITE.find((x) => x.id === id)!;
				const form = f.form(v);
				let q: Phrase;
				if (id === 'must') {
					const p = rng.pick(['1s', '2p', '3p', '1p'] as Person[]);
					q = { r: `${PRONOUN[p].r} ${form}`, en: `${cap(PRONOUN[p].en)} must ${v.en[0]}`, alt: [form] };
				} else if (id === 'can' || id === 'cannot') {
					const pr = rng.pick(PRONOUNS.filter((x) => x.id !== 'adhu'));
					q = {
						r: `${pr.by} ${form}`,
						en: `${cap(pr.enCases[0])} ${id === 'can' ? 'can' : 'can’t'} ${v.en[0]}`,
						alt: [form],
						note: 'Ability uses the “by me” form: ennaala, unnaala, ungaLaala…'
					};
				} else q = { r: form, en: f.en(v) };
				const others = ids.filter((i) => i !== id).map((i) => NON_FINITE.find((x) => x.id === i)!.form(v));
				return rng.next() < 0.6
					? { kind: 'type', dir: 'to-target', q, hint: `${v.id} · ${f.label}`, explain: f.note }
					: { kind: 'mcq', dir: 'to-target', q, distractors: rng.sample(others, 3).map((o) => q.r.replace(form, o)), hint: v.id, explain: f.note };
			});
		}
	},
	{
		id: 'cases',
		title: 'Case endings',
		description: '-kku, -la, -leerundhu, -a, -oDa: the endings that do the work of English prepositions.',
		generate(rng, count) {
			const usable: Case[] = ['acc', 'dat', 'loc', 'abl', 'gen'];
			return Array.from({ length: count }, (): Exercise => {
				const n = rng.pick(NOUNS);
				const c = rng.pick(usable);
				const info = CASES.find((x) => x.id === c)!;
				const en =
					c === 'loc' && n.person
						? `with / at ${n.en}`
						: c === 'gen'
							? `${n.en}’s`
							: c === 'acc'
								? `the ${n.en} (as object)`
								: `${info.en.split(' / ')[0]} the ${n.en}`;
				const q: Phrase = { r: n.spoken[c], en, formal: n.written[c], alt: [n.written[c]] };
				const ds = rng.sample(usable.filter((x) => x !== c).map((x) => n.spoken[x]), 3);
				return rng.next() < 0.5
					? { kind: 'type', dir: 'to-target', q, hint: `${n.id} · ${info.label}`, explain: info.note }
					: { kind: 'mcq', dir: 'to-target', q, distractors: ds, hint: n.id, explain: info.note };
			});
		}
	},
	{
		id: 'pronouns',
		title: 'Pronoun forms',
		description: 'me, to me, my — enna, enakku, en — for every pronoun.',
		generate(rng, count) {
			return Array.from({ length: count }, (): Exercise => {
				const p = rng.pick(PRONOUNS);
				const k = 1 + rng.int(3);
				const q: Phrase = { r: p.spoken[k], en: `${p.enCases[k]}  (${p.en})`, alt: [p.written[k]], formal: p.written[k] };
				const pool = PRONOUNS.filter((o) => o !== p).map((o) => o.spoken[k]).concat([1, 2, 3].filter((x) => x !== k).map((x) => p.spoken[x]));
				const ds = rng.sample([...new Set(pool)].filter((d) => d !== q.r), 3);
				return rng.next() < 0.5 ? { kind: 'type', dir: 'to-target', q } : { kind: 'mcq', dir: 'to-target', q, distractors: ds };
			});
		}
	},
	{
		id: 'dative-subjects',
		title: 'Feelings & knowing (dative subjects)',
		description: '“I’m hungry”, “I know Tamil”, “she likes coffee” — said as “to me hunger happens”.',
		generate(rng, count) {
			const be = (s: string, t: boolean) => (t ? 'is' : s === 'I' ? 'am' : 'are');
			const preds: { r: string; en: (s: string, third: boolean) => string }[] = [
				{ r: 'pasikkudhu', en: (s, t) => `${s} ${be(s, t)} hungry` },
				{ r: 'thaagamaa irukku', en: (s, t) => `${s} ${be(s, t)} thirsty` },
				{ r: 'theriyum', en: (s, t) => `${s} know${t ? 's' : ''}` },
				{ r: 'theriyaadhu', en: (s, t) => `${s} ${t ? 'doesn’t' : 'don’t'} know` },
				{ r: 'thamizh theriyum', en: (s, t) => `${s} know${t ? 's' : ''} Tamil` },
				{ r: 'kaapi piDikkum', en: (s, t) => `${s} like${t ? 's' : ''} coffee` },
				{ r: 'thala valikkudhu', en: (s, t) => `${s} ${t ? 'has' : 'have'} a headache` },
				{ r: 'thuukkam varudhu', en: (s, t) => `${s} ${be(s, t)} sleepy` },
				{ r: 'neeram illa', en: (s, t) => `${s} ${t ? 'doesn’t' : 'don’t'} have time` },
				{ r: 'puriyala', en: (s, t) => `${s} ${t ? 'doesn’t' : 'don’t'} understand` },
				{ r: 'veeNum', en: (s, t) => `${s} want${t ? 's' : ''} it` }
			];
			const subjects = PRONOUNS.filter((p) => !['adhu', 'naama'].includes(p.id));
			return Array.from({ length: count }, (): Exercise => {
				const s = rng.pick(subjects);
				const pr = rng.pick(preds);
				const third = ['avan', 'ava'].includes(s.id);
				const subjEn = s.enCases[0] === 'I' ? 'I' : cap(s.enCases[0]);
				const q: Phrase = { r: `${s.spoken[2]} ${pr.r}`, en: pr.en(subjEn, third), formal: `${s.written[2]} ${pr.r}` };
				const wrong = `${s.spoken[0]} ${pr.r}`;
				return rng.next() < 0.5
					? { kind: 'type', dir: 'to-target', q, explain: 'Feelings, knowing, liking and wanting “happen to” you: the subject goes in the dative (-kku).' }
					: {
							kind: 'mcq',
							dir: 'to-target',
							q,
							distractors: [wrong, ...rng.sample(subjects.filter((x) => x !== s).map((x) => `${x.spoken[2]} ${pr.r}`), 2)],
							explain: `Not “${wrong}” — these predicates take a dative subject.`
						};
			});
		}
	},
	{
		id: 'numbers',
		title: 'Numbers 1–100',
		description: 'Spoken numbers for prices, times and phone numbers.',
		generate(rng, count) {
			return Array.from({ length: count }, (): Exercise => {
				const n = rng.next() < 0.4 ? 1 + rng.int(20) : 1 + rng.int(100);
				const q: Phrase = { r: numberWord(n), en: String(n) };
				const near = [...new Set([n + 1, n - 1, n + 10, n - 10, (n % 10) * 10 + Math.floor(n / 10)])].filter((x) => x > 0 && x <= 100 && x !== n).slice(0, 3);
				const roll = rng.next();
				if (roll < 0.35) return { kind: 'listen', q, distractors: near.map(String) };
				if (roll < 0.7) return { kind: 'type', dir: 'to-target', q };
				return { kind: 'mcq', dir: 'to-target', q, distractors: near.map(numberWord) };
			});
		}
	}
];
