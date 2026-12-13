/**
 * Case endings (vibhakti) for nouns and pronouns, spoken first with the written form alongside.
 * Kannada marks "to / in / from / of / object" with suffixes rather than prepositions, and the
 * suffix shape depends on how the noun ends and whether it refers to a person.
 */

export type NounClass = 'a' | 'e' | 'i' | 'u' | 'person-a' | 'person-i';

export type Case = 'nom' | 'acc' | 'dat' | 'gen' | 'loc' | 'abl' | 'soc';

export const CASES: { id: Case; label: string; en: string; note: string }[] = [
	{ id: 'nom', label: 'Nominative', en: '(subject)', note: 'Dictionary form; subject of the sentence.' },
	{ id: 'acc', label: 'Accusative', en: '(object)', note: 'Direct object. Often dropped for non-specific things: kaafi kuDi (drink coffee).' },
	{ id: 'dat', label: 'Dative', en: 'to / for', note: 'Direction (to Mysuru), recipient (to Amma), and the “experiencer” in nange hasivu (to-me hunger).' },
	{ id: 'gen', label: 'Genitive', en: 'of / ’s', note: 'Possession: maneya baagilu — the house’s door.' },
	{ id: 'loc', label: 'Locative', en: 'in / at', note: 'Location: maneli (at home), bengaLuuralli (in Bengaluru). With people use … hatra (near / with).' },
	{ id: 'abl', label: 'Ablative / instrumental', en: 'from / by', note: 'Source and means: mysuurinda (from Mysuru), basinda (by bus).' },
	{ id: 'soc', label: 'With (jote)', en: 'with', note: 'Genitive + jote: ammana jote — with Mother.' }
];

export interface Noun {
	id: string;
	en: string;
	cls: NounClass;
	/** Spoken plural nominative, if commonly used. */
	pl?: string;
}

export const NOUNS: Noun[] = [
	{ id: 'mane', en: 'house / home', cls: 'e', pl: 'manegaLu' },
	{ id: 'shaale', en: 'school', cls: 'e' },
	{ id: 'pustaka', en: 'book', cls: 'a', pl: 'pustakagaLu' },
	{ id: 'kelsa', en: 'work / job', cls: 'a' },
	{ id: 'uuTa', en: 'meal', cls: 'a' },
	{ id: 'mara', en: 'tree', cls: 'a', pl: 'maragaLu' },
	{ id: 'angaDi', en: 'shop', cls: 'i', pl: 'angaDigaLu' },
	{ id: 'kaafi', en: 'coffee', cls: 'i' },
	{ id: 'uuru', en: 'town / hometown', cls: 'u', pl: 'uurugaLu' },
	{ id: 'aafiisu', en: 'office', cls: 'u' },
	{ id: 'bassu', en: 'bus', cls: 'u' },
	{ id: 'niiru', en: 'water', cls: 'u' },
	{ id: 'haalu', en: 'milk', cls: 'u' },
	{ id: 'amma', en: 'mother', cls: 'person-a' },
	{ id: 'appa', en: 'father', cls: 'person-a' },
	{ id: 'akka', en: 'elder sister', cls: 'person-a' },
	{ id: 'aNNa', en: 'elder brother', cls: 'person-a' },
	{ id: 'huDuga', en: 'boy', cls: 'person-a', pl: 'huDugru' },
	{ id: 'sneehita', en: 'friend (m)', cls: 'person-a', pl: 'sneehitru' },
	{ id: 'tangi', en: 'younger sister', cls: 'person-i' },
	{ id: 'huDugi', en: 'girl', cls: 'person-i', pl: 'huDugiiru' }
];

export const nounById = (id: string) => {
	const n = NOUNS.find((n) => n.id === id);
	if (!n) throw new Error(`Unknown noun ${id}`);
	return n;
};

type Forms = Record<Case, string>;

export function decline(n: Noun): { spoken: Forms; written: Forms } {
	const x = n.id;
	const s = x.slice(0, -1); // stem without final vowel
	switch (n.cls) {
		case 'a':
			return {
				spoken: { nom: x, acc: x + 'na', dat: x + 'kke', gen: x + 'da', loc: x + 'dalli', abl: x + 'dinda', soc: x + 'da jote' },
				written: { nom: x, acc: x + 'vannu', dat: x + 'kke', gen: x + 'da', loc: x + 'dalli', abl: x + 'dinda', soc: x + 'da jote' }
			};
		case 'e':
			return {
				spoken: { nom: x, acc: x + 'na', dat: x + 'ge', gen: x + 'ya', loc: x + 'li', abl: x + 'yinda', soc: x + 'ya jote' },
				written: { nom: x, acc: x + 'yannu', dat: x + 'ge', gen: x + 'ya', loc: x + 'yalli', abl: x + 'yinda', soc: x + 'ya jote' }
			};
		case 'i':
			return {
				spoken: { nom: x, acc: x + 'na', dat: x + 'ge', gen: x + 'ya', loc: x + 'yalli', abl: x + 'yinda', soc: x + 'ya jote' },
				written: { nom: x, acc: x + 'yannu', dat: x + 'ge', gen: x + 'ya', loc: x + 'yalli', abl: x + 'yinda', soc: x + 'ya jote' }
			};
		case 'u':
			return {
				spoken: { nom: x, acc: s + 'anna', dat: s + 'ige', gen: s + 'ina', loc: s + 'alli', abl: s + 'inda', soc: s + 'ina jote' },
				written: { nom: x, acc: s + 'annu', dat: s + 'ige', gen: s + 'ina', loc: s + 'alli', abl: s + 'inda', soc: s + 'ina jote' }
			};
		case 'person-a':
			return {
				spoken: { nom: x, acc: x + 'nna', dat: x + 'nge', gen: x + 'na', loc: x + 'na hatra', abl: x + 'ninda', soc: x + 'na jote' },
				written: { nom: x, acc: x + 'nannu', dat: x + 'nige', gen: x + 'na', loc: x + 'na hattira', abl: x + 'ninda', soc: x + 'na jote' }
			};
		case 'person-i':
			return {
				spoken: { nom: x, acc: x + 'na', dat: x + 'ge', gen: x + 'ya', loc: x + 'ya hatra', abl: x + 'yinda', soc: x + 'ya jote' },
				written: { nom: x, acc: x + 'yannu', dat: x + 'ge', gen: x + 'ya', loc: x + 'ya hattira', abl: x + 'yinda', soc: x + 'ya jote' }
			};
	}
}

// ---------------------------------------------------------------------------
// Pronouns — irregular, so listed in full.
// ---------------------------------------------------------------------------

export interface PronounForms {
	id: string;
	en: string;
	/** English forms for nom / acc / dat / gen. */
	enCases: [string, string, string, string];
	spoken: Pick<Forms, 'nom' | 'acc' | 'dat' | 'gen'>;
	written: Pick<Forms, 'nom' | 'acc' | 'dat' | 'gen'>;
}

const P = (
	id: string,
	en: string,
	enCases: PronounForms['enCases'],
	spoken: [string, string, string, string],
	written: [string, string, string, string]
): PronounForms => ({
	id,
	en,
	enCases,
	spoken: { nom: spoken[0], acc: spoken[1], dat: spoken[2], gen: spoken[3] },
	written: { nom: written[0], acc: written[1], dat: written[2], gen: written[3] }
});

export const PRONOUNS: PronounForms[] = [
	P('naanu', 'I', ['I', 'me', 'to me', 'my'], ['naanu', 'nannanna', 'nange', 'nanna'], ['naanu', 'nannannu', 'nanage', 'nanna']),
	P('niinu', 'you (informal)', ['you', 'you', 'to you', 'your'], ['niinu', 'ninnanna', 'ninge', 'ninna'], ['niinu', 'ninnannu', 'ninage', 'ninna']),
	P('avnu', 'he (that man)', ['he', 'him', 'to him', 'his'], ['avnu', 'avnanna', 'avange', 'avna'], ['avanu', 'avanannu', 'avanige', 'avana']),
	P('avLu', 'she (that woman)', ['she', 'her', 'to her', 'her'], ['avLu', 'avLanna', 'avLige', 'avLa'], ['avaLu', 'avaLannu', 'avaLige', 'avaLa']),
	P('adu', 'it / that', ['it', 'it', 'to it', 'its'], ['adu', 'adanna', 'adakke', 'adara'], ['adu', 'adannu', 'adakke', 'adara']),
	P('naavu', 'we', ['we', 'us', 'to us', 'our'], ['naavu', 'nammanna', 'namge', 'namma'], ['naavu', 'nammannu', 'namage', 'namma']),
	P('niivu', 'you (polite / plural)', ['you', 'you', 'to you', 'your'], ['niivu', 'nimmanna', 'nimge', 'nimma'], ['niivu', 'nimmannu', 'nimage', 'nimma']),
	P('avru', 'they / he, she (polite)', ['they', 'them', 'to them', 'their'], ['avru', 'avranna', 'avrige', 'avra'], ['avaru', 'avarannu', 'avarige', 'avara'])
];

// ---------------------------------------------------------------------------
// Numbers
// ---------------------------------------------------------------------------

const UNITS = ['', 'ondu', 'eraDu', 'muuru', 'naalku', 'aidu', 'aaru', 'eeLu', 'enTu', 'ombattu'];
const TEENS = ['hattu', 'hannondu', 'hanneraDu', 'hadimuuru', 'hadinaalku', 'hadinaidu', 'hadinaaru', 'hadineeLu', 'hadinenTu', 'hattombattu'];
const TENS = ['', 'hattu', 'ippattu', 'muuvattu', 'nalavattu', 'aivattu', 'aravattu', 'eppattu', 'embattu', 'tombattu'];

/** Kannada number word for 0–999. Compound tens drop -u before a vowel and keep -t- before a consonant. */
export function numberWord(n: number): string {
	if (n === 0) return 'sonne';
	if (n < 10) return UNITS[n];
	if (n < 20) return TEENS[n - 10];
	if (n < 100) {
		const t = TENS[Math.floor(n / 10)];
		const u = n % 10;
		if (!u) return t;
		const unit = UNITS[u];
		return /^[aeiou]/.test(unit) ? t.slice(0, -1) + unit : t.slice(0, -2) + unit;
	}
	if (n === 100) return 'nuuru';
	const h = Math.floor(n / 100);
	const rest = n % 100;
	const hundreds = h === 1 ? 'nuura' : ['', '', 'innuura', 'munnuura', 'naanuura', 'ainuura', 'aarunuura', 'eeLnuura', 'enTnuura', 'ombainuura'][h];
	if (!rest) return hundreds.replace(/a$/, 'u');
	return `${hundreds} ${numberWord(rest)}`;
}
