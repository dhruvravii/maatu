import { describe, expect, it } from 'vitest';
import { formatRoman, looseKey, romanToDevanagari, strictKey, toNative, toRoman } from './script';

const cases: [string, string][] = [
	['vaNakkam', 'வணக்கம்'],
	['naan', 'நான்'],
	['nii', 'நீ'],
	['niinga', 'நீங்க'],
	['thamizh', 'தமிழ்'],
	['nanRi', 'நன்றி'],
	['enna', 'என்ன'],
	['inga', 'இங்க'],
	['vandhaan', 'வந்தான்'],
	['konjam', 'கொஞ்சம்'],
	['saappaaDu', 'சாப்பாடு'],
	['jaasthi', 'ஜாஸ்தி'],
	['bas', 'பஸ்'],
	['viiDu', 'வீடு'],
	['kaDai', 'கடை'],
	['pooReen', 'போறேன்'],
	['paNReen', 'பண்றேன்'],
	['vareen', 'வரேன்'],
	['eppaDi irukkiinga?', 'எப்படி இருக்கீங்க?'],
	['oNNu', 'ஒண்ணு'],
	['reNDu', 'ரெண்டு'],
	['aaRu', 'ஆறு'],
	['kaapi', 'காபி'],
	['theriyum', 'தெரியும்'],
	['puriyala', 'புரியல'],
	['kashTam', 'கஷ்டம்'],
	['pazham', 'பழம்'],
	['anju', 'அஞ்சு'],
	['kaaRRu', 'காற்று']
];

describe('tamil script', () => {
	it.each(cases)('%s → %s', (r, n) => expect(toNative(r)).toBe(n));
	it.each(cases)('round-trips %s loosely', (r) => expect(looseKey(toRoman(toNative(r)))).toBe(looseKey(r)));
	it('shows and accepts pronunciation spellings', () => {
		expect(formatRoman('nanRi', 'simple')).toBe('nandri');
		expect(strictKey('nandri')).toBe(strictKey('nanRi'));
		expect(formatRoman('thamizh', 'iso')).toBe('tamiḻ'.replace('t', 'th'));
	});
	it('keeps voicing for the Hindi-voice fallback', () => {
		expect(romanToDevanagari('vandhaan')).toBe('वन्दान्');
		expect(romanToDevanagari('enga')).toBe('एन्गा');
	});
});

describe('tamil spelling rules', () => {
	it.each([
		['lanDan', 'லண்டன்'],
		['frenDu', 'ஃப்ரெண்டு'],
		['thamizh_naaDu', 'தமிழ்நாடு'],
		['naan_gu', 'நான்கு'],
		['avanooDa', 'அவனோட'],
		['kuuDa', 'கூட'],
		['aafiiSukku', 'ஆஃபீஸுக்கு'],
		['appuRam', 'அப்புறம்'],
		['miiTTing', 'மீட்டிங்'],
		['enga', 'எங்க'],
		['saravaNan', 'சரவணன்']
	])('%s → %s', (r, n) => expect(toNative(r)).toBe(n));
});
