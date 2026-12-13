/**
 * Spoken (standard colloquial, “Chennai/film”) Tamil verbs, with literary/written forms.
 * Analysis follows Schiffman, *A Reference Grammar of Spoken Tamil* (1999) and Asher,
 * *Tamil* (Lingua Descriptive Studies, 1982).
 *
 * Stems per verb:
 *   pres + link — present: pooR-een (link R), var-een (no link), paakku-R-een
 *   past        — past stem: poon-een, vandh-een, paNNin-een
 *   fut         — future stem: poov-een, varuv-een, paapp-een
 *   inf         — infinitive: pooga, vara (also the base for negatives and modals)
 *   vp          — verbal participle (“having …”): pooyi, vandhu, paNNi
 */

export type Person = '1s' | '2s' | '3m' | '3f' | '3n' | '1p' | '2p' | '3p';
export const PERSONS: Person[] = ['1s', '2s', '3m', '3f', '3n', '1p', '2p', '3p'];

export const PRONOUN: Record<Person, { r: string; formal: string; en: string; label: string }> = {
	'1s': { r: 'naan', formal: 'naan', en: 'I', label: 'I' },
	'2s': { r: 'nii', formal: 'nii', en: 'you', label: 'you (informal)' },
	'3m': { r: 'avan', formal: 'avan', en: 'he', label: 'he' },
	'3f': { r: 'ava', formal: 'avaL', en: 'she', label: 'she' },
	'3n': { r: 'adhu', formal: 'adhu', en: 'it', label: 'it' },
	'1p': { r: 'naanga', formal: 'naangaL', en: 'we', label: 'we' },
	'2p': { r: 'niinga', formal: 'niingaL', en: 'you', label: 'you (polite / plural)' },
	'3p': { r: 'avanga', formal: 'avargaL', en: 'they', label: 'they / he, she (polite)' }
};

export interface Verb {
	id: string;
	en: [string, string, string, string, string];
	pres: string;
	link: '' | 'R';
	pres3n: string;
	past: string;
	past3n: string;
	fut: string;
	inf: string;
	vp: string;
	polite?: string;
	/** Hortative “let's” override (poolaam, not poogalaam). */
	hort?: string;
	/** Written stems: present (with -kiR-/-giR-), past, future. */
	w: [string, string, string];
}

const V = (
	id: string,
	en: Verb['en'],
	pres: string,
	link: Verb['link'],
	pres3n: string,
	past: string,
	past3n: string,
	fut: string,
	inf: string,
	vp: string,
	w: Verb['w'],
	extra: Partial<Verb> = {}
): Verb => ({ id, en, pres, link, pres3n, past, past3n, fut, inf, vp, w, ...extra });

export const VERBS: Verb[] = [
	V('vaa', ['come', 'came', 'comes', 'coming', 'come'], 'var', '', 'varudhu', 'vandh', 'vandhuchchu', 'varuv', 'vara', 'vandhu', ['varugiR', 'vandh', 'varuv'], { polite: 'vaanga' }),
	V('poo', ['go', 'went', 'goes', 'going', 'gone'], 'poo', 'R', 'poogudhu', 'poon', 'poochchu', 'poov', 'pooga', 'pooyi', ['poogiR', 'poon', 'poov'], { hort: 'poolaam' }),
	V('paNNu', ['do', 'did', 'does', 'doing', 'done'], 'paN', 'R', 'paNNudhu', 'paNNin', 'paNNuchchu', 'paNNuv', 'paNNa', 'paNNi', ['seygiR', 'seydh', 'seyv']),
	V('saapDu', ['eat', 'ate', 'eats', 'eating', 'eaten'], 'saapDu', 'R', 'saapDudhu', 'saapT', 'saapTuchchu', 'saapDuv', 'saapDa', 'saapTTu', ['saappiDugiR', 'saappiTT', 'saappiDuv']),
	V('paaru', ['see', 'saw', 'sees', 'seeing', 'seen'], 'paakku', 'R', 'paakkudhu', 'paatth', 'paatthuchchu', 'paapp', 'paakka', 'paatthu', ['paarkkiR', 'paartth', 'paarpp']),
	V('kuDi', ['drink', 'drank', 'drinks', 'drinking', 'drunk'], 'kuDikku', 'R', 'kuDikkudhu', 'kuDichch', 'kuDichchuchchu', 'kuDipp', 'kuDikka', 'kuDichchu', ['kuDikkiR', 'kuDitth', 'kuDipp'], { polite: 'kuDinga' }),
	V('peesu', ['speak', 'spoke', 'speaks', 'speaking', 'spoken'], 'peesu', 'R', 'peesudhu', 'peesin', 'peesuchchu', 'peesuv', 'peesa', 'peesi', ['peesugiR', 'peesin', 'peesuv']),
	V('iru', ['stay', 'stayed', 'stays', 'staying', 'stayed'], 'irukk', '', 'irukku', 'irundh', 'irundhuchchu', 'irupp', 'irukka', 'irundhu', ['irukkiR', 'irundh', 'irupp'], { polite: 'irunga' }),
	V('sollu', ['say', 'said', 'says', 'saying', 'said'], 'sol', 'R', 'solludhu', 'sonn', 'sonnuchchu', 'solluv', 'solla', 'solli', ['solgiR', 'sonn', 'solv']),
	V('kuDu', ['give', 'gave', 'gives', 'giving', 'given'], 'kuDukku', 'R', 'kuDukkudhu', 'kuDutth', 'kuDutthuchchu', 'kuDupp', 'kuDukka', 'kuDutthu', ['koDukkiR', 'koDutth', 'koDupp']),
	V('vaangu', ['buy', 'bought', 'buys', 'buying', 'bought'], 'vaangu', 'R', 'vaangudhu', 'vaangin', 'vaanguchchu', 'vaanguv', 'vaanga', 'vaangi', ['vaangugiR', 'vaangin', 'vaanguv']),
	V('keeLu', ['ask', 'asked', 'asks', 'asking', 'asked'], 'keekku', 'R', 'keekkudhu', 'keeTT', 'keeTTuchchu', 'keepp', 'keekka', 'keeTTu', ['keeTkiR', 'keeTT', 'keeTp']),
	V('paDi', ['study', 'studied', 'studies', 'studying', 'studied'], 'paDikku', 'R', 'paDikkudhu', 'paDichch', 'paDichchuchchu', 'paDipp', 'paDikka', 'paDichchu', ['paDikkiR', 'paDitth', 'paDipp'], { polite: 'paDinga' }),
	V('thuungu', ['sleep', 'slept', 'sleeps', 'sleeping', 'slept'], 'thuungu', 'R', 'thuungudhu', 'thuungin', 'thuunguchchu', 'thuunguv', 'thuunga', 'thuungi', ['thuungugiR', 'thuungin', 'thuunguv']),
	V('ezhudhu', ['write', 'wrote', 'writes', 'writing', 'written'], 'ezhudhu', 'R', 'ezhudhudhu', 'ezhudhin', 'ezhudhuchchu', 'ezhudhuv', 'ezhudha', 'ezhudhi', ['ezhudhugiR', 'ezhudhin', 'ezhudhuv']),
	V('uTkaaru', ['sit', 'sat', 'sits', 'sitting', 'sat'], 'uTkaaru', 'R', 'uTkaarudhu', 'uTkaandh', 'uTkaandhuchchu', 'uTkaaruv', 'uTkaara', 'uTkaandhu', ['uTkaarugiR', 'uTkaarndh', 'uTkaaruv']),
	V('kaatthiru', ['wait', 'waited', 'waits', 'waiting', 'waited'], 'kaatthirukk', '', 'kaatthirukku', 'kaatthirundh', 'kaatthirundhuchchu', 'kaatthirupp', 'kaatthirukka', 'kaatthirundhu', ['kaatthirukkiR', 'kaatthirundh', 'kaatthirupp'], { polite: 'kaatthirunga' })
];

export const verbById = (id: string) => {
	const v = VERBS.find((v) => v.id === id);
	if (!v) throw new Error(`Unknown verb ${id}`);
	return v;
};

// Spoken person endings (present, past and future share them).
const END: Record<Exclude<Person, '3n'>, string> = {
	'1s': 'een', '2s': 'a', '3m': 'aan', '3f': 'aa', '1p': 'oom', '2p': 'iinga', '3p': 'aanga'
};
// Written endings.
const W_END: Record<Person, string> = {
	'1s': 'een', '2s': 'aay', '3m': 'aan', '3f': 'aaL', '3n': 'adhu', '1p': 'oom', '2p': 'iirgaL', '3p': 'aargaL'
};
/** Spoken present of iru “be”, the auxiliary of continuous and perfect forms. */
export const IRU: Record<Person, string> = {
	'1s': 'irukkeen', '2s': 'irukka', '3m': 'irukkaan', '3f': 'irukkaa', '3n': 'irukku', '1p': 'irukkoom', '2p': 'irukkiinga', '3p': 'irukkaanga'
};
const MAATT: Record<Exclude<Person, '3n'>, string> = {
	'1s': 'maaTTeen', '2s': 'maaTTa', '3m': 'maaTTaan', '3f': 'maaTTaa', '1p': 'maaTToom', '2p': 'maaTTiinga', '3p': 'maaTTaanga'
};

export type Tense = 'present' | 'past' | 'future' | 'continuous' | 'perfect' | 'negPast' | 'negFuture';

export const TENSES: { id: Tense; label: string; note: string }[] = [
	{ id: 'present', label: 'Present', note: '“I go / I’m going” — also used for the near future: naaLaikku pooReen, “I’ll go tomorrow”.' },
	{ id: 'past', label: 'Past', note: 'Past stem + person ending: poon-een, vandh-een, paNNin-een.' },
	{ id: 'future', label: 'Future', note: 'Firmer future and habits: pooveen, “I will go”. In speech the present often replaces it.' },
	{ id: 'continuous', label: 'Continuous', note: '“I am (in the middle of) doing”: participle + kiTTu + irukkeen.' },
	{ id: 'perfect', label: 'Perfect', note: '“I have done”: participle + irukkeen (vandhirukkeen, “I have come”).' },
	{ id: 'negPast', label: 'Negative (didn’t / not now)', note: 'Infinitive + -la, same for every person: varala, “didn’t come / isn’t coming”.' },
	{ id: 'negFuture', label: 'Negative future (won’t)', note: 'Infinitive + maaTT- + person: vara maaTTeen, “I won’t come”. For “it”: varaadhu.' }
];

const stripVowel = (s: string) => s.replace(/[iu]$/, '');
const infRoot = (v: Verb) => v.inf.replace(/a$/, '');

/** Spoken form, without the pronoun. */
export function conjugate(v: Verb, tense: Tense, p: Person): string {
	switch (tense) {
		case 'present':
			return p === '3n' ? v.pres3n : v.pres + v.link + END[p];
		case 'past':
			return p === '3n' ? v.past3n : v.past + END[p];
		case 'future':
			return p === '3n' ? infRoot(v) + 'um' : v.fut + END[p];
		case 'continuous':
			return `${v.vp}kiTTu ${IRU[p]}`;
		case 'perfect':
			return stripVowel(v.vp) + IRU[p];
		case 'negPast':
			return v.inf + 'la';
		case 'negFuture':
			return p === '3n' ? infRoot(v) + 'aadhu' : `${v.inf} ${MAATT[p]}`;
	}
}

/** Written (literary) Tamil, for the tenses with a regular written form. */
export function conjugateWritten(v: Verb, tense: Tense, p: Person): string | undefined {
	const [pres, past, fut] = v.w;
	switch (tense) {
		case 'present':
			return pres + W_END[p];
		case 'past':
			return past + W_END[p];
		case 'future':
			return p === '3n' ? infRoot(v) + 'um' : fut + W_END[p];
		case 'negPast':
			return v.inf + 'villai';
		default:
			return undefined;
	}
}

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

export interface NonFinite {
	id: string;
	label: string;
	en: (v: Verb) => string;
	form: (v: Verb) => string;
	note?: string;
}

const imp = (v: Verb) => v.id;

export const NON_FINITE: NonFinite[] = [
	{ id: 'imp', label: 'Command (informal)', en: (v) => `${cap(v.en[0])}!`, form: imp, note: 'To friends, children, younger people.' },
	{ id: 'polite', label: 'Command (polite)', en: (v) => `Please ${v.en[0]}.`, form: (v) => v.polite ?? imp(v) + 'nga', note: 'Add -nga: the default with anyone you don’t know.' },
	{ id: 'hort', label: 'Let’s … / may …', en: (v) => `Let’s ${v.en[0]}.`, form: (v) => v.hort ?? v.inf + 'laam', note: 'Also “may”: niinga poolaam, “you may go”.' },
	{ id: 'proh', label: 'Don’t … (informal)', en: (v) => `Don’t ${v.en[0]}!`, form: (v) => infRoot(v) + 'aadha' },
	{ id: 'prohPolite', label: 'Don’t … (polite)', en: (v) => `Please don’t ${v.en[0]}.`, form: (v) => infRoot(v) + 'aadhiinga' },
	{ id: 'must', label: 'must / have to', en: (v) => `(I) must ${v.en[0]}`, form: (v) => v.inf + 'Num', note: 'Same for every person: naan pooganum, avanga pooganum.' },
	{ id: 'needNot', label: 'needn’t / don’t want to', en: (v) => `(you) needn’t ${v.en[0]}`, form: (v) => `${v.inf} veeNDaam` },
	{ id: 'can', label: 'can', en: (v) => `(I) can ${v.en[0]}`, form: (v) => `${v.inf} muDiyum`, note: 'With the “by me” form: ennaala vara muDiyum.' },
	{ id: 'cannot', label: 'cannot', en: (v) => `(I) can’t ${v.en[0]}`, form: (v) => `${v.inf} muDiyaadhu`, note: 'ennaala vara muDiyaadhu — “I can’t come”.' },
	{ id: 'cond', label: 'if …', en: (v) => `if (I) ${v.en[0]}`, form: (v) => v.past + 'aa', note: 'Past stem + -aa: niinga vandhaa, “if you come”.' },
	{ id: 'vp', label: 'having …-ed (and then)', en: (v) => `having ${v.en[4]}`, form: (v) => v.vp, note: 'Chains actions: saapTTu vareen — “I’ll eat and come”.' },
	{ id: 'rel', label: 'that …-ed (relative)', en: (v) => `(the one) that ${v.en[1]}`, form: (v) => v.past + 'a', note: 'naan paattha paDam — “the film I saw”.' },
	{ id: 'vn', label: 'the …-ing / what …-ed', en: (v) => `what (someone) ${v.en[1]}`, form: (v) => v.past + 'adhu', note: 'niinga sonnadhu — “what you said”.' }
];

export function englishFor(v: Verb, tense: Tense, p: Person): string {
	const subj = PRONOUN[p].en;
	const third = p === '3m' || p === '3f' || p === '3n';
	const be = p === '1s' ? 'am' : third ? 'is' : 'are';
	const have = third ? 'has' : 'have';
	const doAux = third ? 'doesn’t' : 'don’t';
	const [base, past, s3, ing, pp] = v.en;
	const s = cap(subj);
	switch (tense) {
		case 'present':
			return `${s} ${third ? s3 : base} / ${be} ${ing}`;
		case 'past':
			return `${s} ${past}`;
		case 'future':
			return `${s} will ${base}`;
		case 'continuous':
			return `${s} ${be} ${ing} (right now)`;
		case 'perfect':
			return `${s} ${have} ${pp}`;
		case 'negPast':
			return `${s} didn’t ${base} / ${be} not ${ing}`;
		case 'negFuture':
			return `${s} won’t ${base} / ${doAux} ${base}`;
	}
}
