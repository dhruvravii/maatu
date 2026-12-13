/**
 * Tamil case forms. Spoken Tamil’s endings are regular but the noun stems change shape
 * (viiDu → viiTT-, maram → maratth-), so forms are listed per noun rather than derived.
 */

export type Case = 'nom' | 'acc' | 'dat' | 'loc' | 'abl' | 'gen';

export const CASES: { id: Case; label: string; en: string; note: string }[] = [
	{ id: 'nom', label: 'Nominative', en: '(subject)', note: 'Dictionary form.' },
	{ id: 'acc', label: 'Accusative -a', en: '(object)', note: 'Specific or human objects: avana paatthen, “I saw him”. Written -ai.' },
	{ id: 'dat', label: 'Dative -kku', en: 'to / for', note: 'Direction and recipient (viiTTukku, “to the house”), and the experiencer in enakku pasikkudhu.' },
	{ id: 'loc', label: 'Locative -la', en: 'in / at', note: 'viiTla, “at home”. With people, -kiTTa: ammaakiTTa, “with / from Mother”. Written -il.' },
	{ id: 'abl', label: 'Ablative -leerundhu', en: 'from', note: 'chennaileerundhu, “from Chennai”. Written -ilirundhu.' },
	{ id: 'gen', label: 'Genitive -oDa', en: 'of / ’s', note: 'ammaavooDa viiDu, “Mother’s house”. Often just juxtaposed: amma viiDu.' }
];

export interface Noun {
	id: string;
	en: string;
	person?: boolean;
	spoken: Record<Case, string>;
	written: Record<Case, string>;
}

const N = (id: string, en: string, spoken: string[], written: string[], person = false): Noun => {
	const keys: Case[] = ['nom', 'acc', 'dat', 'loc', 'abl', 'gen'];
	return {
		id,
		en,
		person,
		spoken: Object.fromEntries(keys.map((k, i) => [k, spoken[i]])) as Record<Case, string>,
		written: Object.fromEntries(keys.map((k, i) => [k, written[i]])) as Record<Case, string>
	};
};

export const NOUNS: Noun[] = [
	N('viiDu', 'house / home', ['viiDu', 'viiTTa', 'viiTTukku', 'viiTla', 'viiTleerundhu', 'viiTTooDa'], ['viiDu', 'viiTTai', 'viiTTukku', 'viiTTil', 'viiTTilirundhu', 'viiTTin']),
	N('kaDai', 'shop', ['kaDai', 'kaDaiya', 'kaDaikku', 'kaDaila', 'kaDaileerundhu', 'kaDaiyooDa'], ['kaDai', 'kaDaiyai', 'kaDaikku', 'kaDaiyil', 'kaDaiyilirundhu', 'kaDaiyin']),
	N('aafiis', 'office', ['aafiis', 'aafiisa', 'aafiiSukku', 'aafiisla', 'aafiisleerundhu', 'aafiisooDa'], ['aafiis', 'aafiisai', 'aafiiSukku', 'aafiisil', 'aafiisilirundhu', 'aafiisin']),
	N('pustagam', 'book', ['pustagam', 'pustagatha', 'pustagatthukku', 'pustagatthula', 'pustagatthuleerundhu', 'pustagatthooDa'], ['puttagam', 'puttagatthai', 'puttagatthukku', 'puttagatthil', 'puttagatthilirundhu', 'puttagatthin']),
	N('maram', 'tree', ['maram', 'maratha', 'maratthukku', 'maratthula', 'maratthuleerundhu', 'maratthooDa'], ['maram', 'maratthai', 'maratthukku', 'maratthil', 'maratthilirundhu', 'maratthin']),
	N('uuru', 'town / hometown', ['uuru', 'uura', 'uurukku', 'uurla', 'uurleerundhu', 'uurooDa'], ['uur', 'uurai', 'uurukku', 'uuril', 'uurilirundhu', 'uurin']),
	N('chennai', 'Chennai', ['chennai', 'chennaiya', 'chennaikku', 'chennaila', 'chennaileerundhu', 'chennaiyooDa'], ['chennai', 'chennaiyai', 'chennaikku', 'chennaiyil', 'chennaiyilirundhu', 'chennaiyin']),
	N('ammaa', 'mother', ['ammaa', 'ammaava', 'ammaavukku', 'ammaakiTTa', 'ammaakiTTeerundhu', 'ammaavooDa'], ['ammaa', 'ammaavai', 'ammaavukku', 'ammaaviDam', 'ammaaviDamirundhu', 'ammaavin'], true),
	N('appaa', 'father', ['appaa', 'appaava', 'appaavukku', 'appaakiTTa', 'appaakiTTeerundhu', 'appaavooDa'], ['appaa', 'appaavai', 'appaavukku', 'appaaviDam', 'appaaviDamirundhu', 'appaavin'], true),
	N('thambi', 'younger brother', ['thambi', 'thambiya', 'thambikku', 'thambikiTTa', 'thambikiTTeerundhu', 'thambiyooDa'], ['thambi', 'thambiyai', 'thambikku', 'thambiyiDam', 'thambiyiDamirundhu', 'thambiyin'], true),
	N('frenDu', 'friend', ['frenDu', 'frenDa', 'frenDukku', 'frenDukiTTa', 'frenDukiTTeerundhu', 'frenDooDa'], ['naNban', 'naNbanai', 'naNbanukku', 'naNbaniDam', 'naNbaniDamirundhu', 'naNbanin'], true)
];

export const nounById = (id: string) => {
	const n = NOUNS.find((n) => n.id === id);
	if (!n) throw new Error(`Unknown noun ${id}`);
	return n;
};

export interface PronounForms {
	id: string;
	en: string;
	enCases: [string, string, string, string];
	/** nom, acc, dat, gen */
	spoken: [string, string, string, string];
	written: [string, string, string, string];
	/** “by me” (instrumental), used with muDiyum “can”. */
	by: string;
}

const P = (id: string, en: string, enCases: PronounForms['enCases'], spoken: PronounForms['spoken'], written: PronounForms['written'], by: string): PronounForms => ({
	id,
	en,
	enCases,
	spoken,
	written,
	by
});

export const PRONOUNS: PronounForms[] = [
	P('naan', 'I', ['I', 'me', 'to me', 'my'], ['naan', 'enna', 'enakku', 'en'], ['naan', 'ennai', 'enakku', 'en'], 'ennaala'),
	P('nii', 'you (informal)', ['you', 'you', 'to you', 'your'], ['nii', 'unna', 'unakku', 'un'], ['nii', 'unnai', 'unakku', 'un'], 'unnaala'),
	P('avan', 'he', ['he', 'him', 'to him', 'his'], ['avan', 'avana', 'avanukku', 'avanooDa'], ['avan', 'avanai', 'avanukku', 'avanuDaiya'], 'avanaala'),
	P('ava', 'she', ['she', 'her', 'to her', 'her'], ['ava', 'avaLa', 'avaLukku', 'avaLooDa'], ['avaL', 'avaLai', 'avaLukku', 'avaLuDaiya'], 'avaLaala'),
	P('adhu', 'it / that', ['it', 'it', 'to it', 'its'], ['adhu', 'adha', 'adhukku', 'adhooDa'], ['adhu', 'adhai', 'adharku', 'adhan'], 'adhaala'),
	P('naanga', 'we (not you)', ['we', 'us', 'to us', 'our'], ['naanga', 'engaLa', 'engaLukku', 'enga'], ['naangaL', 'engaLai', 'engaLukku', 'engaL'], 'engaLaala'),
	P('naama', 'we (including you)', ['we', 'us', 'to us', 'our'], ['naama', 'namma', 'namakku', 'namma'], ['naam', 'nammai', 'namakku', 'nam'], 'nammaala'),
	P('niinga', 'you (polite / plural)', ['you', 'you', 'to you', 'your'], ['niinga', 'ungaLa', 'ungaLukku', 'unga'], ['niingaL', 'ungaLai', 'ungaLukku', 'ungaL'], 'ungaLaala'),
	P('avanga', 'they / he, she (polite)', ['they', 'them', 'to them', 'their'], ['avanga', 'avangaLa', 'avangaLukku', 'avangaLooDa'], ['avargaL', 'avargaLai', 'avargaLukku', 'avargaLuDaiya'], 'avangaLaala')
];

// ---------------------------------------------------------------------------
// Numbers (spoken)
// ---------------------------------------------------------------------------

const UNITS = ['', 'oNNu', 'reNDu', 'muuNu', 'naalu', 'anju', 'aaRu', 'eezhu', 'eTTu', 'ombadhu'];
const TEENS = ['patthu', 'padhinoNNu', 'panneNDu', 'padhimuuNu', 'padhinaalu', 'padhinanju', 'padhinaaRu', 'padhineezhu', 'padhineTTu', 'patthombadhu'];
const TENS = ['', 'patthu', 'irubadhu', 'muppadhu', 'naappadhu', 'ambadhu', 'aRubadhu', 'ezhubadhu', 'eNbadhu', 'thoNNuuRu'];
/** Tens before a unit: irubadhu → irubatthi (oNNu). */
const TENS_LINK = ['', '', 'irubatthi', 'muppatthi', 'naappatthi', 'ambatthi', 'aRubatthi', 'ezhubatthi', 'eNbatthi', 'thoNNuutthi'];
/** Written forms of 1–10, for the reading course. */
export const WRITTEN_NUMBERS = ['', 'onRu', 'iraNDu', 'muunRu', 'naan_gu', 'aindhu', 'aaRu', 'eezhu', 'eTTu', 'onbadhu', 'patthu'];

export function numberWord(n: number): string {
	if (n === 0) return 'puujyam';
	if (n < 10) return UNITS[n];
	if (n < 20) return TEENS[n - 10];
	if (n < 100) {
		const t = Math.floor(n / 10);
		const u = n % 10;
		return u ? `${TENS_LINK[t]} ${UNITS[u]}` : TENS[t];
	}
	if (n === 100) return 'nuuRu';
	if (n < 200) return `nuutthi ${numberWord(n - 100)}`;
	throw new Error('numbers above 199 not supported');
}
