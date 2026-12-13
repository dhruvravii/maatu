/**
 * Spoken (Bengaluru/Mysuru colloquial) Kannada verb morphology, with the written standard
 * alongside. Stem analysis follows Schiffman, *A Reference Grammar of Spoken Kannada* (1983)
 * and Sridhar, *Kannada* (Routledge Descriptive Grammars, 1990).
 *
 * Every verb is described by a handful of stems; all forms are derived from them:
 *   root  — joins vowel-initial suffixes: infinitive (root+a), hortative (root+ooNa) …
 *   np    — spoken non-past stem (maaDt- → maaDtiini)
 *   past  — past stem (maaDid- → maaDide); irregular verbs differ mostly here
 *   cp    — conjunctive participle ("having done": maaDi, bandu) → perfect tenses
 */

export type Person = '1s' | '2s' | '3m' | '3f' | '3n' | '1p' | '2p' | '3p';
export const PERSONS: Person[] = ['1s', '2s', '3m', '3f', '3n', '1p', '2p', '3p'];

export const PRONOUN: Record<Person, { r: string; formal: string; en: string; label: string }> = {
	'1s': { r: 'naanu', formal: 'naanu', en: 'I', label: 'I' },
	'2s': { r: 'niinu', formal: 'niinu', en: 'you', label: 'you (informal)' },
	'3m': { r: 'avnu', formal: 'avanu', en: 'he', label: 'he' },
	'3f': { r: 'avLu', formal: 'avaLu', en: 'she', label: 'she' },
	'3n': { r: 'adu', formal: 'adu', en: 'it', label: 'it' },
	'1p': { r: 'naavu', formal: 'naavu', en: 'we', label: 'we' },
	'2p': { r: 'niivu', formal: 'niivu', en: 'you', label: 'you (polite / plural)' },
	'3p': { r: 'avru', formal: 'avaru', en: 'they', label: 'they / he, she (polite)' }
};

export interface Verb {
	id: string;
	/** English: base, past, 3sg present, -ing, past participle. */
	en: [string, string, string, string, string];
	root: string;
	np: string;
	past: string;
	cp: string;
	/** Overrides for irregular forms. */
	npIt?: string;
	pastIt?: string;
	writtenPastIt?: string;
	imp?: string;
	polite?: string;
	/** Stem before beeku / beeDa / bahudu in speech (tin-beeku, not tinn-beeku). */
	modal?: string;
	/** Conditional stem override ("if …"): spoken iru → idre, not iddre. */
	cond?: string;
	/** Written non-past stem (maaDutt-). Defaults to root + utt. */
	wnp?: string;
	/** Rarely used with personal subjects (aagu "become/happen"). */
	impersonal?: boolean;
}

const V = (
	id: string,
	en: Verb['en'],
	root: string,
	np: string,
	past: string,
	cp: string,
	extra: Partial<Verb> = {}
): Verb => ({ id, en, root, np, past, cp, ...extra });

export const VERBS: Verb[] = [
	V('maaDu', ['do', 'did', 'does', 'doing', 'done'], 'maaD', 'maaDt', 'maaDid', 'maaDi'),
	V('hoogu', ['go', 'went', 'goes', 'going', 'gone'], 'hoog', 'hoogt', 'hood', 'hoogi', {
		pastIt: 'hooytu',
		writtenPastIt: 'hooyitu'
	}),
	V('baa', ['come', 'came', 'comes', 'coming', 'come'], 'bar', 'bart', 'band', 'bandu', {
		npIt: 'barutte',
		imp: 'baa',
		polite: 'banni'
	}),
	V('tinnu', ['eat', 'ate', 'eats', 'eating', 'eaten'], 'tinn', 'tint', 'tind', 'tindu', { modal: 'tin' }),
	V('kuDi', ['drink', 'drank', 'drinks', 'drinking', 'drunk'], 'kuDiy', 'kuDit', 'kuDid', 'kuDidu', {
		imp: 'kuDi',
		polite: 'kuDiyiri',
		modal: 'kuDi'
	}),
	V('nooDu', ['see', 'saw', 'sees', 'seeing', 'seen'], 'nooD', 'nooDt', 'nooDid', 'nooDi'),
	V('keeLu', ['ask', 'asked', 'asks', 'asking', 'asked'], 'keeL', 'keeLt', 'keeLid', 'keeLi'),
	V('heeLu', ['tell', 'told', 'tells', 'telling', 'told'], 'heeL', 'heeLt', 'heeLid', 'heeLi'),
	V('koDu', ['give', 'gave', 'gives', 'giving', 'given'], 'koD', 'koDt', 'koTT', 'koTTu'),
	V('oodu', ['study', 'studied', 'studies', 'studying', 'studied'], 'ood', 'oodt', 'oodid', 'oodi'),
	V('ooDu', ['run', 'ran', 'runs', 'running', 'run'], 'ooD', 'ooDt', 'ooDid', 'ooDi'),
	V('bare', ['write', 'wrote', 'writes', 'writing', 'written'], 'barey', 'baret', 'bared', 'baredu', {
		imp: 'bare',
		polite: 'bareyiri',
		modal: 'bareya',
		pastIt: 'bareyitu'
	}),
	V('maataaDu', ['speak', 'spoke', 'speaks', 'speaking', 'spoken'], 'maataaD', 'maataaDt', 'maataaDid', 'maataaDi'),
	V('aaDu', ['play', 'played', 'plays', 'playing', 'played'], 'aaD', 'aaDt', 'aaDid', 'aaDi'),
	V('nagu', ['laugh', 'laughed', 'laughs', 'laughing', 'laughed'], 'nag', 'nagt', 'nakk', 'nakku'),
	V('malagu', ['sleep', 'slept', 'sleeps', 'sleeping', 'slept'], 'malag', 'malagt', 'malagid', 'malagi'),
	V('eeLu', ['get up', 'got up', 'gets up', 'getting up', 'got up'], 'eeL', 'eeLt', 'edd', 'eddu'),
	V('kalisu', ['teach', 'taught', 'teaches', 'teaching', 'taught'], 'kalis', 'kalist', 'kalisid', 'kalisi'),
	V('kaayi', ['wait', 'waited', 'waits', 'waiting', 'waited'], 'kaay', 'kaayt', 'kaayd', 'kaaydu', {
		imp: 'kaayi',
		polite: 'kaayiri'
	}),
	V('iru', ['stay', 'stayed', 'stays', 'staying', 'stayed'], 'ir', 'irt', 'idd', 'iddu', { polite: 'iri', cond: 'idre' }),
	V('nillu', ['stand', 'stood', 'stands', 'standing', 'stood'], 'nill', 'nilt', 'nint', 'nintu', { polite: 'nilli' }),
	V('huDuku', ['search', 'searched', 'searches', 'searching', 'searched'], 'huDuk', 'huDukt', 'huDukid', 'huDuki'),
	V('biDu', ['leave', 'left', 'leaves', 'leaving', 'left'], 'biD', 'biDt', 'biTT', 'biTTu'),
	V('iDu', ['put', 'put', 'puts', 'putting', 'put'], 'iD', 'iDt', 'iTT', 'iTTu'),
	V('aagu', ['happen', 'happened', 'happens', 'happening', 'happened'], 'aag', 'aagt', 'aay', 'aagi', {
		npIt: 'aagatte',
		pastIt: 'aaytu',
		writtenPastIt: 'aayitu',
		impersonal: true
	})
];

export const verbById = (id: string) => {
	const v = VERBS.find((v) => v.id === id);
	if (!v) throw new Error(`Unknown verb ${id}`);
	return v;
};

// ---------------------------------------------------------------------------
// Endings
// ---------------------------------------------------------------------------

const NP_END: Record<Person, string> = {
	'1s': 'iini', '2s': 'iiya', '3m': 'aane', '3f': 'aaLe', '3n': 'atte', '1p': 'iivi', '2p': 'iiri', '3p': 'aare'
};
const PAST_END: Record<Person, string> = {
	'1s': 'e', '2s': 'e', '3m': 'a', '3f': 'aLu', '3n': '', '1p': 'vi', '2p': 'ri', '3p': 'ru'
};
/** Present of iru "be" — also the auxiliary in continuous and perfect forms. */
export const BE_PRESENT: Record<Person, string> = {
	'1s': 'iddiini', '2s': 'iddiiya', '3m': 'idaane', '3f': 'idaaLe', '3n': 'ide', '1p': 'iddiivi', '2p': 'iddiiri', '3p': 'idaare'
};
export const BE_PAST: Record<Person, string> = {
	'1s': 'idde', '2s': 'idde', '3m': 'idda', '3f': 'iddaLu', '3n': 'ittu', '1p': 'iddvi', '2p': 'iddri', '3p': 'iddru'
};
const W_NP_END: Record<Person, string> = {
	'1s': 'eene', '2s': 'iiye', '3m': 'aane', '3f': 'aaLe', '3n': 'ade', '1p': 'eeve', '2p': 'iiri', '3p': 'aare'
};
const W_PAST_END: Record<Person, string> = {
	'1s': 'enu', '2s': 'e', '3m': 'anu', '3f': 'aLu', '3n': '', '1p': 'evu', '2p': 'iri', '3p': 'aru'
};

const W_BE: Record<Person, string> = {
	'1s': 'iddeene', '2s': 'iddiiye', '3m': 'iddaane', '3f': 'iddaaLe', '3n': 'ide', '1p': 'iddeeve', '2p': 'iddiiri', '3p': 'iddaare'
};

const stripFinalVowel = (s: string) => s.replace(/[aeiou]$/, '');

function pastNeuter(v: Verb): string {
	if (v.pastIt) return v.pastIt;
	const p = v.past;
	// band → bantu, tind → tintu, kuDid → kuDitu ; edd → ettu, idd → ittu ; else maaDid → maaDitu
	if (/dd$/.test(p)) return p.slice(0, -2) + 'ttu';
	if (/[^d]d$/.test(p)) return p.slice(0, -1) + 'tu';
	return p + 'itu';
}

export type Tense =
	| 'nonpast'
	| 'past'
	| 'continuous'
	| 'pastContinuous'
	| 'perfect'
	| 'negNonpast'
	| 'negPast'
	| 'negContinuous';

export const TENSES: { id: Tense; label: string; note: string }[] = [
	{ id: 'nonpast', label: 'Present-future', note: 'Habitual present and future: “I go / I will go”.' },
	{ id: 'past', label: 'Past', note: 'Simple past: “I went”.' },
	{ id: 'continuous', label: 'Present continuous', note: '“I am going” — non-past stem + iru.' },
	{ id: 'pastContinuous', label: 'Past continuous', note: '“I was going”.' },
	{ id: 'perfect', label: 'Present perfect', note: '“I have gone” — participle + iru.' },
	{ id: 'negNonpast', label: 'Negative present-future', note: '“I don’t / won’t go” — infinitive + -lla, same for every person.' },
	{ id: 'negPast', label: 'Negative past', note: '“I didn’t go” — infinitive + -lilla, same for every person.' },
	{ id: 'negContinuous', label: 'Negative continuous', note: '“I’m not going (right now)”.' }
];

export const infinitive = (v: Verb) => v.root + 'a';

/** Spoken form, without the pronoun. */
export function conjugate(v: Verb, tense: Tense, p: Person): string {
	switch (tense) {
		case 'nonpast':
			return p === '3n' ? (v.npIt ?? v.root + 'atte') : v.np + NP_END[p];
		case 'past':
			return p === '3n' ? pastNeuter(v) : v.past + PAST_END[p];
		case 'continuous':
			return v.np + BE_PRESENT[p];
		case 'pastContinuous':
			return v.np + BE_PAST[p];
		case 'perfect':
			return stripFinalVowel(v.cp) + BE_PRESENT[p];
		case 'negNonpast':
			return infinitive(v) + 'lla';
		case 'negPast':
			return infinitive(v) + 'lilla';
		case 'negContinuous':
			return v.np + 'illa';
	}
}

/** Written/formal standard, for the tenses that have a distinct written form. */
export function conjugateWritten(v: Verb, tense: Tense, p: Person): string | undefined {
	const wnp = v.wnp ?? v.root + 'utt';
	switch (tense) {
		case 'nonpast':
			return wnp + W_NP_END[p];
		case 'past':
			return p === '3n' ? (v.writtenPastIt ?? pastNeuter(v)) : v.past + W_PAST_END[p];
		case 'continuous':
			return wnp + W_BE[p];
		case 'negNonpast':
			return v.root + 'uvudilla';
		case 'negPast':
			return infinitive(v) + 'lilla';
		default:
			return undefined;
	}
}

export interface NonFinite {
	id: string;
	label: string;
	en: (v: Verb) => string;
	form: (v: Verb) => string;
	note?: string;
}

const modal = (v: Verb) => v.modal ?? v.root;

export const NON_FINITE: NonFinite[] = [
	{ id: 'imp', label: 'Command (informal)', en: (v) => `${cap(v.en[0])}!`, form: (v) => v.imp ?? v.id, note: 'To friends, children, younger people.' },
	{ id: 'polite', label: 'Command (polite)', en: (v) => `Please ${v.en[0]}.`, form: (v) => v.polite ?? v.root + 'i', note: 'To elders, strangers, shopkeepers — the default with people you don’t know.' },
	{ id: 'hort', label: 'Let’s …', en: (v) => `Let’s ${v.en[0]}.`, form: (v) => v.root + 'ooNa' },
	{ id: 'proh', label: 'Don’t … (informal)', en: (v) => `Don’t ${v.en[0]}!`, form: (v) => modal(v) + 'beeDa' },
	{ id: 'prohPolite', label: 'Don’t … (polite)', en: (v) => `Please don’t ${v.en[0]}.`, form: (v) => modal(v) + 'beeDi' },
	{ id: 'must', label: 'must / have to', en: (v) => `(I) must ${v.en[0]}`, form: (v) => modal(v) + 'beeku', note: 'Same for every person: naanu hoogbeeku, avru hoogbeeku.' },
	{ id: 'may', label: 'may / can (permission)', en: (v) => `(you) may ${v.en[0]}`, form: (v) => modal(v) + 'bahudu' },
	{ id: 'can', label: 'can (ability)', en: (v) => `(I) can ${v.en[0]}`, form: (v) => `${infinitive(v)}kke aagatte`, note: 'Takes a dative subject: nange maaDakke aagatte.' },
	{ id: 'cannot', label: 'cannot', en: (v) => `(I) can’t ${v.en[0]}`, form: (v) => `${infinitive(v)}kke aagalla`, note: 'nange barakke aagalla — “I can’t come”.' },
	{ id: 'cond', label: 'if …', en: (v) => `if (I) ${v.en[0]}`, form: (v) => v.cond ?? v.past + 're', note: 'Built on the past stem but not past in meaning: niivu bandre — “if you come”.' },
	{ id: 'conc', label: 'even if …', en: (v) => `even if (I) ${v.en[0]}`, form: (v) => (v.cond ? v.cond.replace(/re$/, 'ruu') : v.past + 'ruu') },
	{ id: 'cp', label: 'having …-ed (and then)', en: (v) => `having ${v.en[4]}`, form: (v) => v.cp, note: 'Chains actions: uuTa maaDi bartiini — “I’ll eat and come”.' },
	{ id: 'relPast', label: 'that …-ed (relative)', en: (v) => `(the one) that ${v.en[1]}`, form: (v) => v.past + 'a', note: 'naanu nooDida cinema — “the film I saw”.' },
	{ id: 'relNonpast', label: 'that …-s (relative)', en: (v) => `(the one) that ${v.en[2]}`, form: (v) => v.root + 'oo', note: 'kannaDa maataaDoo jana — “people who speak Kannada”.' },
	{ id: 'vn', label: '…-ing (verbal noun)', en: (v) => `${v.en[3]} (as a noun)`, form: (v) => v.root + 'oodu', note: 'kannaDa kaliyoodu kaShTa alla — “learning Kannada isn’t hard”.' },
	{ id: 'purpose', label: 'to … (purpose)', en: (v) => `(in order) to ${v.en[0]}`, form: (v) => infinitive(v) + 'kke' }
];

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

// ---------------------------------------------------------------------------
// English glosses for generated drills
// ---------------------------------------------------------------------------

export function englishFor(v: Verb, tense: Tense, p: Person): string {
	const subj = PRONOUN[p].en;
	const third = p === '3m' || p === '3f' || p === '3n';
	const be = p === '1s' ? 'am' : third ? 'is' : 'are';
	const beP = p === '1s' || third ? 'was' : 'were';
	const have = third ? 'has' : 'have';
	const doAux = third ? 'doesn’t' : 'don’t';
	const [base, past, s3, ing, pp] = v.en;
	const s = cap(subj);
	switch (tense) {
		case 'nonpast':
			return `${s} ${third ? s3 : base} / will ${base}`;
		case 'past':
			return `${s} ${past}`;
		case 'continuous':
			return `${s} ${be} ${ing}`;
		case 'pastContinuous':
			return `${s} ${beP} ${ing}`;
		case 'perfect':
			return `${s} ${have} ${pp}`;
		case 'negNonpast':
			return `${s} ${doAux} ${base} / won’t ${base}`;
		case 'negPast':
			return `${s} didn’t ${base}`;
		case 'negContinuous':
			return `${s} ${be} not ${ing}`;
	}
}
