import type { ScriptSystem, SpeechFallback } from '#lib/core/types.ts';

/**
 * Tamil authoring romanization (same conventions as the Kannada pack where possible):
 *   long vowels doubled:  aa ii uu ee oo ; ai au
 *   retroflex capitals:   T D N L ; zh = ழ ; R = ற (alveolar r) ; Sh/sh = ஷ, S = ஸ
 *   voicing is written (g, d, b, j) even though Tamil script doesn't mark it:
 *     k/g → க, t/th/d/dh → த, T/D → ட, p/b → ப, ch → ச
 *   n is spelled by position, as Tamil orthography does:
 *     word-initial or before t/d → ந ; before T/D → ண ; before k/g → ங ; before ch/j → ஞ ; elsewhere → ன
 *     (n_g blocks the ங rule where spelling keeps ன்: naan_gu → நான்கு)
 *   s → ச between vowels / word-initially, ஸ before a consonant or at word end (jaasthi, bas)
 *   j after ஞ is written ச (konjam → கொஞ்சம்); otherwise ஜ
 *   f → ஃப ; H → ஃ ; _ = invisible break
 */

const VOWELS: Record<string, [independent: string, sign: string]> = {
	a: ['அ', ''],
	aa: ['ஆ', 'ா'],
	i: ['இ', 'ி'],
	ii: ['ஈ', 'ீ'],
	u: ['உ', 'ு'],
	uu: ['ஊ', 'ூ'],
	e: ['எ', 'ெ'],
	ee: ['ஏ', 'ே'],
	ai: ['ஐ', 'ை'],
	o: ['ஒ', 'ொ'],
	oo: ['ஓ', 'ோ'],
	au: ['ஔ', 'ௌ'],
	ou: ['ஔ', 'ௌ']
};

const FIXED: Record<string, string> = {
	k: 'க', kh: 'க', g: 'க', gh: 'க',
	ch: 'ச', sh: 'ஷ', Sh: 'ஷ', S: 'ஸ',
	T: 'ட', Th: 'ட', D: 'ட', Dh: 'ட', N: 'ண',
	t: 'த', th: 'த', d: 'த', dh: 'த',
	ny: 'ஞ',
	p: 'ப', ph: 'ப', b: 'ப', bh: 'ப', f: 'ஃப',
	m: 'ம', y: 'ய', r: 'ர', l: 'ல', v: 'வ', w: 'வ',
	zh: 'ழ', L: 'ள', R: 'ற', h: 'ஹ'
};
// Resolved by context: n, s, j.
const CONTEXTUAL = ['n', 's', 'j'];

const PULLI = '்';
const TOKENS = [...Object.keys(VOWELS), ...Object.keys(FIXED), ...CONTEXTUAL, 'H', '_'].sort((a, b) => b.length - a.length);

type Tok = { t: string; kind: 'v' | 'c' | 'x' | 'other' };

function tokenize(s: string): Tok[] {
	const out: Tok[] = [];
	let i = 0;
	while (i < s.length) {
		const tok = TOKENS.find((t) => s.startsWith(t, i));
		if (!tok) {
			out.push({ t: s[i], kind: 'other' });
			i++;
			continue;
		}
		out.push({ t: tok, kind: tok in VOWELS ? 'v' : tok === 'H' || tok === '_' ? 'x' : 'c' });
		i += tok.length;
	}
	return out;
}

const VELAR = new Set(['k', 'kh', 'g', 'gh']);
const PALATAL = new Set(['ch', 'j']);
const DENTAL = new Set(['t', 'th', 'd', 'dh']);
const RETROFLEX = new Set(['T', 'Th', 'D', 'Dh']);

function consonant(toks: Tok[], i: number, prevGlyph: string): string {
	const { t } = toks[i];
	const next = toks[i + 1];
	const prev = toks[i - 1];
	if (t === 'n') {
		if (next?.kind === 'c' && VELAR.has(next.t)) return 'ங';
		if (next?.kind === 'c' && PALATAL.has(next.t)) return 'ஞ';
		if (next?.kind === 'c' && DENTAL.has(next.t)) return 'ந';
		if (next?.kind === 'c' && RETROFLEX.has(next.t)) return 'ண';
		// Word-initial, or after an explicit _ break (compounds: thamizh_naaDu).
		if (!prev || prev.kind === 'other' || prev.t === '_') return 'ந';
		return 'ன';
	}
	if (t === 's') return next?.kind === 'v' ? 'ச' : 'ஸ';
	if (t === 'j') return prevGlyph === 'ஞ' ? 'ச' : 'ஜ';
	return FIXED[t];
}

export function toNative(roman: string): string {
	const toks = tokenize(roman);
	let out = '';
	let prevGlyph = '';
	for (let i = 0; i < toks.length; i++) {
		const { t, kind } = toks[i];
		if (kind === 'v') {
			out += VOWELS[t][0];
			prevGlyph = '';
		} else if (kind === 'c') {
			// Word-final "ng" (English loans: miiTTing, sTraang) is written ங், not ங்க்.
			if (t === 'n' && toks[i + 1]?.t === 'g' && (!toks[i + 2] || toks[i + 2].kind === 'other')) {
				out += 'ங' + PULLI;
				prevGlyph = 'ங';
				i++;
				continue;
			}
			const g = consonant(toks, i, prevGlyph);
			out += g;
			prevGlyph = g;
			const next = toks[i + 1];
			if (next?.kind === 'v') {
				out += VOWELS[next.t][1];
				i++;
			} else out += PULLI;
		} else if (t === 'H') out += 'ஃ';
		else if (t !== '_') {
			out += t;
			prevGlyph = '';
		}
	}
	return out;
}

// ---------------------------------------------------------------------------
// Native → roman (for grading speech recognition)
// ---------------------------------------------------------------------------

const N2R: Record<string, string> = {
	க: 'k', ங: 'n', ச: 's', ஞ: 'n', ட: 'T', ண: 'N', த: 't', ந: 'n', ப: 'p', ம: 'm', ய: 'y', ர: 'r', ல: 'l',
	வ: 'v', ழ: 'zh', ள: 'L', ற: 'R', ன: 'n', ஜ: 'j', ஷ: 'sh', ஸ: 's', ஹ: 'h', ஶ: 'sh'
};
const N2R_IND = new Map(Object.entries(VOWELS).filter(([r]) => r !== 'ou').map(([r, [ind]]) => [ind, r]));
const N2R_SIGN = new Map(Object.entries(VOWELS).filter(([r, [, s]]) => s && r !== 'ou').map(([r, [, s]]) => [s, r]));

export function toRoman(native: string): string {
	const chars = [...native.normalize('NFC')];
	let out = '';
	for (let i = 0; i < chars.length; i++) {
		const c = chars[i];
		const cons = N2R[c];
		if (cons) {
			out += cons;
			const n = chars[i + 1];
			if (n === PULLI) i++;
			else if (n && N2R_SIGN.has(n)) {
				out += N2R_SIGN.get(n);
				i++;
			} else out += 'a';
		} else if (N2R_IND.has(c)) out += N2R_IND.get(c);
		else if (c === 'ஃ') out += 'f';
		else if (c >= '௦' && c <= '௯') out += String(c.charCodeAt(0) - 0x0be6);
		else out += c;
	}
	return out;
}

// ---------------------------------------------------------------------------
// Display and answer keys
// ---------------------------------------------------------------------------

const FROM_DIACRITICS: [RegExp, string][] = [
	[/ā/g, 'aa'], [/ī/g, 'ii'], [/ū/g, 'uu'], [/ē/g, 'ee'], [/ō/g, 'oo'],
	[/ṭ/g, 'T'], [/ḍ/g, 'D'], [/ṇ/g, 'N'], [/ḷ/g, 'L'], [/ḻ/g, 'zh'], [/ṟ/g, 'R'], [/ṉ/g, 'n'], [/ṅ/g, 'n'], [/ñ/g, 'n'], [/ṣ/g, 'sh'], [/ś/g, 'sh']
];

function clean(s: string): string {
	let r = s.normalize('NFC');
	for (const [re, to] of FROM_DIACRITICS) r = r.replace(re, to);
	return r
		.replace(/[_.,!?;:"“”'‘’()\-–—]/g, ' ')
		.replace(/\s+/g, ' ')
		.trim();
}

/** Learners type the pronunciation (nandri, kaattru); map it back to the spelling (nanRi, kaaRRu). */
export function strictKey(s: string): string {
	return clean(s).replace(/ndr/g, 'nR').replace(/ttr/g, 'RR');
}

export function looseKey(s: string): string {
	return strictKey(s)
		.toLowerCase()
		.replace(/ch|sh/g, 's')
		.replace(/zh/g, 'z')
		.replace(/([kgtdpbs])h/g, '$1')
		.replace(/g/g, 'k')
		.replace(/d/g, 't')
		.replace(/b/g, 'p')
		.replace(/j/g, 's')
		.replace(/f/g, 'p')
		.replace(/w/g, 'v')
		.replace(/([a-z])\1+/g, '$1')
		.replace(/ /g, '');
}

const ISO: [RegExp, string][] = [
	[/aa/g, 'ā'], [/ii/g, 'ī'], [/uu/g, 'ū'], [/ee/g, 'ē'], [/oo/g, 'ō'],
	[/zh/g, 'ḻ'], [/Sh/g, 'ṣ'], [/sh/g, 'ś'], [/T/g, 'ṭ'], [/D/g, 'ḍ'], [/N/g, 'ṇ'], [/L/g, 'ḷ'], [/R/g, 'ṟ']
];

export function formatRoman(roman: string, style: string): string {
	const base = roman.replace(/_/g, '').replace(/H/g, 'h');
	if (style === 'iso') {
		let r = base;
		for (const [re, to] of ISO) r = r.replace(re, to);
		return r;
	}
	// Show how ன்ற and ற்ற are actually pronounced.
	return base.replace(/nR/g, 'ndr').replace(/RR/g, 'ttr');
}

export function checkRoman(roman: string): string | undefined {
	const bad = roman.match(/[^a-zA-Z_ .,!?;:'"“”‘’…\-–—/()0-9]/);
	if (bad) return `unexpected character “${bad[0]}”`;
	for (const word of roman.split(/[^a-zA-Z_]+/)) {
		if (!word) continue;
		if (/[qx]/.test(word)) return `“${word}”: q/x are not in the scheme`;
		if (/c(?!h)/.test(word)) return `“${word}”: bare c (use k, s or ch)`;
		if (/[A-Z]/.test(word.replace(/Sh|Th|Dh|[TDNLRSH]/g, ''))) return `“${word}”: unexpected capital`;
	}
	return undefined;
}

// ---------------------------------------------------------------------------
// Speech fallback: romanization → Devanagari for a Hindi voice. Working from the romanization
// (not the script) keeps voicing that Tamil script doesn't write (g vs k, d vs t).
// ---------------------------------------------------------------------------

const DEV_V: Record<string, [string, string]> = {
	a: ['अ', ''], aa: ['आ', 'ा'], i: ['इ', 'ि'], ii: ['ई', 'ी'], u: ['उ', 'ु'], uu: ['ऊ', 'ू'],
	e: ['ए', 'े'], ee: ['ए', 'े'], ai: ['ऐ', 'ै'], o: ['ओ', 'ो'], oo: ['ओ', 'ो'], au: ['औ', 'ौ'], ou: ['औ', 'ौ']
};
const DEV_C: Record<string, string> = {
	k: 'क', kh: 'क', g: 'ग', gh: 'ग', ch: 'च', s: 'स', sh: 'श', Sh: 'ष', S: 'स', j: 'ज',
	T: 'ट', Th: 'ट', D: 'ड', Dh: 'ड', N: 'ण', t: 'त', th: 'त', d: 'द', dh: 'द', n: 'न', ny: 'ञ',
	p: 'प', ph: 'प', b: 'ब', bh: 'ब', f: 'फ़', m: 'म', y: 'य', r: 'र', l: 'ल', v: 'व', w: 'व',
	zh: 'ऴ', L: 'ळ', R: 'र', h: 'ह'
};

export function romanToDevanagari(roman: string): string {
	const toks = tokenize(roman);
	let out = '';
	for (let i = 0; i < toks.length; i++) {
		const { t, kind } = toks[i];
		if (kind === 'v') out += DEV_V[t][0];
		else if (kind === 'c') {
			out += DEV_C[t] ?? '';
			const next = toks[i + 1];
			if (next?.kind === 'v') {
				// Hindi voices drop a word-final short a ("enga" → "eng"); lengthen it to keep it audible.
				const final = next.t === 'a' && (!toks[i + 2] || toks[i + 2].kind === 'other');
				out += final ? 'ा' : DEV_V[next.t][1];
				i++;
			} else out += '्';
		} else if (kind === 'other') out += t;
	}
	return out;
}

export const hindiFallback: SpeechFallback = {
	lang: 'hi-IN',
	label: 'Approximate pronunciation (Hindi voice) — no Tamil voice on this device',
	convert: (native) => romanToDevanagari(toRoman(native)),
	convertRoman: romanToDevanagari
};

const row = (native: string, roman: string, hint: string) => ({ native, roman, hint });

export const tamilScript: ScriptSystem = {
	name: 'Tamil',
	toNative,
	toRoman,
	strictKey,
	looseKey,
	formatRoman,
	checkRoman,
	romanStyles: [
		{ id: 'simple', label: 'Simple', example: 'vareen · nandri · thamizh' },
		{ id: 'iso', label: 'Diacritics', example: 'varēn · nanṟi · tamiḻ' }
	],
	typingHint: 'Double long vowels (aa, ii, ee, oo). Capitals: T D N L (retroflex), R (ற). zh = ழ.',
	alphabet: [
		{
			title: 'Sounds English speakers find hard',
			rows: [
				row('ழ', 'zh', 'the famous Tamil sound: curl the tongue far back and say an r/l without touching — as in தமிழ் thamizh'),
				row('ள / ல', 'L / l', 'retroflex L (tongue curled back) vs plain l'),
				row('ண / ன / ந', 'N / n / n', 'retroflex N vs two dental-ish n letters; ந starts words, ன ends them'),
				row('ற / ர', 'R / r', 'ற is a firmer, tapped/trilled r; ற்ற sounds “ttr”, ன்ற sounds “ndr”'),
				row('ட / த', 'T / t', 'retroflex vs dental; between vowels த often softens to “dh”'),
				row('க', 'k / g / h', 'one letter: k at the start, g after a nasal, often h-like between vowels'),
				row('ச', 'ch / s / j', 'one letter: s or ch at the start and between vowels, j after ஞ'),
				row('ஐ final', '-ai → -a/-e', 'in speech, final ai is said as a short a or e: கடை kaDai → “kaDa”')
			]
		}
	]
};
