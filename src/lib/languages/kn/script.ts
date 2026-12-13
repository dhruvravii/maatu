import type { ScriptSystem, SpeechFallback } from '#lib/core/types.ts';

/**
 * Authoring romanization ("simple" style), chosen to be typeable on a phone keyboard:
 *   long vowels doubled:   aa ii uu ee oo   (short e/o are distinct sounds in Kannada); ai, au (or ou)
 *   retroflex = capital:   T Th D Dh N L Sh
 *   others:                ch chh j sh s y r l v h, aspirates with h (kh gh th dh ph bh)
 *   n/m before a stop of the same place become the anusvara ಂ (banda → ಬಂದ, ombattu → ಒಂಬತ್ತು)
 *   M = explicit anusvara, H = visarga, _ = invisible break to stop letters merging
 */

const VOWELS: Record<string, [independent: string, sign: string]> = {
	a: ['ಅ', ''],
	aa: ['ಆ', 'ಾ'],
	i: ['ಇ', 'ಿ'],
	ii: ['ಈ', 'ೀ'],
	u: ['ಉ', 'ು'],
	uu: ['ಊ', 'ೂ'],
	R: ['ಋ', 'ೃ'],
	e: ['ಎ', 'ೆ'],
	ee: ['ಏ', 'ೇ'],
	ai: ['ಐ', 'ೈ'],
	o: ['ಒ', 'ೊ'],
	oo: ['ಓ', 'ೋ'],
	au: ['ಔ', 'ೌ'],
	ou: ['ಔ', 'ೌ']
};

const CONSONANTS: Record<string, string> = {
	k: 'ಕ', kh: 'ಖ', g: 'ಗ', gh: 'ಘ',
	ch: 'ಚ', chh: 'ಛ', j: 'ಜ', jh: 'ಝ',
	T: 'ಟ', Th: 'ಠ', D: 'ಡ', Dh: 'ಢ', N: 'ಣ',
	t: 'ತ', th: 'ಥ', d: 'ದ', dh: 'ಧ', n: 'ನ',
	p: 'ಪ', ph: 'ಫ', f: 'ಫ', b: 'ಬ', bh: 'ಭ', m: 'ಮ',
	y: 'ಯ', r: 'ರ', l: 'ಲ', v: 'ವ', w: 'ವ', z: 'ಜ',
	sh: 'ಶ', Sh: 'ಷ', s: 'ಸ', h: 'ಹ', L: 'ಳ'
};

const VIRAMA = '್';
const ANUSVARA = 'ಂ';

/** Which consonants a nasal assimilates to (and is written as ಂ before). */
const HOMORGANIC: Record<string, Set<string>> = {
	n: new Set(['k', 'kh', 'g', 'gh', 'ch', 'chh', 'j', 'jh', 't', 'th', 'd', 'dh', 'T', 'Th', 'D', 'Dh']),
	N: new Set(['T', 'Th', 'D', 'Dh']),
	m: new Set(['p', 'ph', 'b', 'bh'])
};

const TOKENS = [...Object.keys(VOWELS), ...Object.keys(CONSONANTS), 'M', 'H', '_'].sort(
	(a, b) => b.length - a.length
);

type Tok = { t: string; kind: 'v' | 'c' | 'x' } | { t: string; kind: 'other' };

function tokenize(word: string): Tok[] {
	const out: Tok[] = [];
	let i = 0;
	while (i < word.length) {
		const tok = TOKENS.find((t) => word.startsWith(t, i));
		if (!tok) {
			out.push({ t: word[i], kind: 'other' });
			i++;
			continue;
		}
		out.push({ t: tok, kind: tok in VOWELS ? 'v' : tok in CONSONANTS ? 'c' : 'x' });
		i += tok.length;
	}
	return out;
}

export function toNative(roman: string): string {
	const toks = tokenize(roman);
	let out = '';
	for (let i = 0; i < toks.length; i++) {
		const { t, kind } = toks[i];
		const next = toks[i + 1];
		if (kind === 'v') {
			out += VOWELS[t][0];
		} else if (kind === 'c') {
			if (next?.kind === 'c' && HOMORGANIC[t]?.has(next.t)) {
				out += ANUSVARA;
				continue;
			}
			out += CONSONANTS[t];
			if (next?.kind === 'v') {
				out += VOWELS[next.t][1];
				i++;
			} else {
				out += VIRAMA;
			}
		} else if (t === 'M') out += ANUSVARA;
		else if (t === 'H') out += 'ಃ';
		else if (t === '_') continue;
		else out += t;
	}
	return out;
}

// ---------------------------------------------------------------------------
// Native → roman (for grading speech recognition output)
// ---------------------------------------------------------------------------

const N2R_CONS = new Map<string, string>();
for (const [r, n] of Object.entries(CONSONANTS)) if (!N2R_CONS.has(n)) N2R_CONS.set(n, r);
N2R_CONS.set('ಱ', 'r').set('ೞ', 'L').set('ಙ', 'n').set('ಞ', 'n');
const N2R_IND = new Map(Object.entries(VOWELS).map(([r, [ind]]) => [ind, r]));
const N2R_SIGN = new Map(Object.entries(VOWELS).filter(([, [, s]]) => s).map(([r, [, s]]) => [s, r]));
const LABIALS = new Set(['ಪ', 'ಫ', 'ಬ', 'ಭ', 'ಮ']);

export function toRoman(native: string): string {
	const chars = [...native.normalize('NFC')];
	let out = '';
	for (let i = 0; i < chars.length; i++) {
		const c = chars[i];
		const next = chars[i + 1];
		const cons = N2R_CONS.get(c);
		if (cons) {
			out += cons;
			let j = i + 1;
			while (chars[j] === '಼') j++; // nukta
			const n = chars[j];
			if (n === VIRAMA) i = j;
			else if (n && N2R_SIGN.has(n)) {
				out += N2R_SIGN.get(n);
				i = j;
			} else {
				out += 'a';
				i = j - 1;
			}
		} else if (N2R_IND.has(c)) out += N2R_IND.get(c);
		else if (c === ANUSVARA) out += next && LABIALS.has(next) ? 'm' : 'n';
		else if (c === 'ಃ') out += 'H';
		else if (c >= '೦' && c <= '೯') out += String(c.charCodeAt(0) - 0x0ce6);
		else if (c === '‌' || c === '‍') continue;
		else out += c;
	}
	return out;
}

// ---------------------------------------------------------------------------
// Display styles and answer keys
// ---------------------------------------------------------------------------

const ISO: [RegExp, string][] = [
	[/aa/g, 'ā'], [/ii/g, 'ī'], [/uu/g, 'ū'], [/ee/g, 'ē'], [/oo/g, 'ō'],
	[/chh/g, '\u0001'], [/ch/g, 'c'], [/\u0001/g, 'ch'],
	[/Th/g, 'ṭh'], [/Dh/g, 'ḍh'], [/Sh/g, 'ṣ'], [/sh/g, 'ś'],
	[/T/g, 'ṭ'], [/D/g, 'ḍ'], [/N/g, 'ṇ'], [/L/g, 'ḷ'], [/M/g, 'ṁ'], [/H/g, 'ḥ'], [/R/g, 'r̥']
];

/** Accept diacritic input too (people paste ISO 15919 / IAST). */
const FROM_DIACRITICS: [RegExp, string][] = [
	[/ā/g, 'aa'], [/ī/g, 'ii'], [/ū/g, 'uu'], [/ē/g, 'ee'], [/ō/g, 'oo'],
	[/ṭ/g, 'T'], [/ḍ/g, 'D'], [/ṇ/g, 'N'], [/ḷ/g, 'L'], [/ṣ/g, 'Sh'], [/ś/g, 'sh'], [/[ṁṃ]/g, 'n'], [/ḥ/g, 'H']
];

function clean(s: string): string {
	let r = s.normalize('NFC');
	for (const [re, to] of FROM_DIACRITICS) r = r.replace(re, to);
	return r
		.replace(/[_.,!?;:"“”'‘’()\-–—]/g, ' ')
		.replace(/\s+/g, ' ')
		.trim();
}

export function strictKey(s: string): string {
	return clean(s).replace(/M/g, 'n');
}

export function looseKey(s: string): string {
	return strictKey(s)
		.toLowerCase()
		.replace(/w/g, 'v')
		.replace(/z/g, 'j')
		.replace(/f/g, 'p')
		.replace(/([kgcjtdpbs])h/g, '$1')
		.replace(/([a-z])\1+/g, '$1')
		.replace(/ /g, '');
}

export function formatRoman(roman: string, style: string): string {
	const base = roman.replace(/_/g, '');
	if (style !== 'iso') return base.replace(/M/g, 'n');
	let r = base;
	for (const [re, to] of ISO) r = r.replace(re, to);
	return r;
}

/**
 * Most iPhones have no Kannada voice, but do have Hindi. Kannada and Devanagari share Unicode
 * layout, so shifting code points gives text a Hindi voice reads as a recognisable approximation.
 */
export const devanagariFallback: SpeechFallback = {
	lang: 'hi-IN',
	label: 'Approximate pronunciation (Hindi voice) — no Kannada voice on this device',
	convert(native) {
		let out = '';
		for (const c of native) {
			const code = c.codePointAt(0)!;
			if (code < 0x0c80 || code > 0x0cff) {
				out += c;
				continue;
			}
			if (c === 'ಎ') out += 'ए';
			else if (c === 'ಒ') out += 'ओ';
			else if (c === 'ೆ') out += 'े';
			else if (c === 'ೊ') out += 'ो';
			else if (c === 'ಱ') out += 'र';
			else out += String.fromCodePoint(code - 0x380);
		}
		return out;
	}
};

const row = (native: string, roman: string, hint: string) => ({ native, roman, hint });

/** Catches English spellings that the scheme can't map (c, q, x, stray capitals). */
export function checkRoman(roman: string): string | undefined {
	const bad = roman.match(/[^a-zA-Z_ .,!?;:'"“”‘’…\-–—/()0-9]/);
	if (bad) return `unexpected character “${bad[0]}”`;
	for (const word of roman.split(/[^a-zA-Z_]+/)) {
		if (!word) continue;
		if (/[qx]/.test(word)) return `“${word}”: q/x are not in the scheme`;
		if (/c(?!h)/.test(word)) return `“${word}”: bare c (use k, s or ch)`;
		if (/[A-Z]/.test(word.replace(/Sh|[TDNLMHR]/g, ''))) return `“${word}”: unexpected capital`;
	}
	return undefined;
}

export const kannadaScript: ScriptSystem = {
	name: 'Kannada',
	checkRoman,
	toNative,
	toRoman,
	strictKey,
	looseKey,
	formatRoman,
	romanStyles: [
		{ id: 'simple', label: 'Simple', example: 'maaDtiini · ooDu · beeLe' },
		{ id: 'iso', label: 'Diacritics', example: 'māḍtīni · ōḍu · bēḷe' }
	],
	typingHint: 'Double long vowels (aa, ii, ee, oo). Capitals for retroflex: T D N L Sh.',
	alphabet: [
		{
			title: 'Vowels (ಸ್ವರಗಳು)',
			rows: [
				row('ಅ', 'a', 'short, like u in “but”'),
				row('ಆ', 'aa', 'long, like a in “father”'),
				row('ಇ', 'i', 'short, like i in “sit”'),
				row('ಈ', 'ii', 'long, like ee in “see”'),
				row('ಉ', 'u', 'short, like u in “put”'),
				row('ಊ', 'uu', 'long, like oo in “food”'),
				row('ಎ', 'e', 'short e — no English equivalent; clipped “e” in “set”'),
				row('ಏ', 'ee', 'long, like a in “cake” without the glide'),
				row('ಐ', 'ai', 'like “eye”'),
				row('ಒ', 'o', 'short o — clipped, like o in “obey”'),
				row('ಓ', 'oo', 'long, like o in “go” without the glide'),
				row('ಔ', 'au', 'like ow in “cow”')
			]
		},
		{
			title: 'The sounds English speakers find hard',
			rows: [
				row('ತ / ದ', 't / d', 'dental: tongue tip touches the back of the upper teeth'),
				row('ಟ / ಡ', 'T / D', 'retroflex: curl the tongue tip back to the roof of the mouth'),
				row('ನ / ಣ', 'n / N', 'dental n vs retroflex N (as in kaNNu, eye)'),
				row('ಲ / ಳ', 'l / L', 'plain l vs retroflex L (as in beeLe, lentils; huDugaLu)'),
				row('ಖ ಘ ಥ ಧ ಫ ಭ', 'kh gh th dh ph bh', 'aspirated: a puff of air; mostly in Sanskrit loans and often relaxed in speech'),
				row('ಶ / ಷ / ಸ', 'sh / Sh / s', 'sh is palatal, Sh retroflex; in casual speech both sound like “sh”'),
				row('ಕ್ಕ ತ್ತ ಪ್ಪ', 'kk tt pp', 'doubled consonants are held longer — akka (elder sister) ≠ aka'),
				row('ಅ final', '-a / -u', 'words end in vowels; speakers often add a light -u to English loans (bas-u, kaar-u)')
			]
		}
	]
};
