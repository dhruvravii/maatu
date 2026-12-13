import { describe, expect, it } from 'vitest';
import { devanagariFallback, formatRoman, looseKey, toNative, toRoman } from './script';

const cases: [string, string][] = [
	['kannaDa', 'ಕನ್ನಡ'],
	['namaskaara', 'ನಮಸ್ಕಾರ'],
	['naanu', 'ನಾನು'],
	['maaDtiini', 'ಮಾಡ್ತೀನಿ'],
	['banda', 'ಬಂದ'],
	['ombattu', 'ಒಂಬತ್ತು'],
	['enTu', 'ಎಂಟು'],
	['nange', 'ನಂಗೆ'],
	['nimge', 'ನಿಮ್ಗೆ'],
	['angaDi', 'ಅಂಗಡಿ'],
	['iShTa', 'ಇಷ್ಟ'],
	['beeLe', 'ಬೇಳೆ'],
	['hoogtiini', 'ಹೋಗ್ತೀನಿ'],
	['eShTu?', 'ಎಷ್ಟು?'],
	['tinbeeku', 'ತಿನ್ಬೇಕು'],
	['banni', 'ಬನ್ನಿ'],
	['uuTa aaytaa?', 'ಊಟ ಆಯ್ತಾ?'],
	['dhanyavaadagaLu', 'ಧನ್ಯವಾದಗಳು'],
	['bengaLuuru', 'ಬೆಂಗಳೂರು'],
	['kelsa', 'ಕೆಲ್ಸ'],
	['hesaru', 'ಹೆಸರು'],
	['bas', 'ಬಸ್'],
	['houdu', 'ಹೌದು'],
	['niivu', 'ನೀವು'],
	['kShamisi', 'ಕ್ಷಮಿಸಿ'],
	['palya', 'ಪಲ್ಯ'],
	['barooke', 'ಬರೋಕೆ']
];

describe('kannada script', () => {
	it.each(cases)('%s → %s', (r, n) => expect(toNative(r)).toBe(n));
	it.each(cases)('round-trips %s loosely', (r) => expect(looseKey(toRoman(toNative(r)))).toBe(looseKey(r)));
	it('formats diacritics', () => {
		expect(formatRoman('maaDtiini', 'iso')).toBe('māḍtīni');
		expect(formatRoman('chikka chhatri', 'iso')).toBe('cikka chatri');
	});
	it('maps to Devanagari for the Hindi-voice fallback', () => {
		expect(devanagariFallback.convert('ಕನ್ನಡ')).toBe('कन्नड');
	});
});
