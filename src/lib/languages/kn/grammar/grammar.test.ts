import { describe, expect, it } from 'vitest';
import { conjugate, conjugateWritten, NON_FINITE, verbById } from './verbs';
import { decline, nounById, numberWord } from './nouns';

const nf = (id: string, verb: string) => NON_FINITE.find((f) => f.id === id)!.form(verbById(verb));

describe('verbs', () => {
	it('builds spoken present-future', () => {
		expect(conjugate(verbById('maaDu'), 'nonpast', '1s')).toBe('maaDtiini');
		expect(conjugate(verbById('baa'), 'nonpast', '3m')).toBe('bartaane');
		expect(conjugate(verbById('baa'), 'nonpast', '3n')).toBe('barutte');
		expect(conjugate(verbById('hoogu'), 'nonpast', '2p')).toBe('hoogtiiri');
	});
	it('builds irregular pasts', () => {
		expect(conjugate(verbById('hoogu'), 'past', '1s')).toBe('hoode');
		expect(conjugate(verbById('hoogu'), 'past', '3n')).toBe('hooytu');
		expect(conjugate(verbById('baa'), 'past', '3n')).toBe('bantu');
		expect(conjugate(verbById('koDu'), 'past', '3m')).toBe('koTTa');
		expect(conjugate(verbById('eeLu'), 'past', '3n')).toBe('ettu');
		expect(conjugate(verbById('maaDu'), 'past', '3n')).toBe('maaDitu');
		expect(conjugate(verbById('tinnu'), 'past', '3p')).toBe('tindru');
	});
	it('builds compound tenses', () => {
		expect(conjugate(verbById('maaDu'), 'continuous', '2s')).toBe('maaDtiddiiya');
		expect(conjugate(verbById('baa'), 'continuous', '3m')).toBe('bartidaane');
		expect(conjugate(verbById('baa'), 'perfect', '1s')).toBe('bandiddiini');
		expect(conjugate(verbById('hoogu'), 'negNonpast', '1s')).toBe('hoogalla');
		expect(conjugate(verbById('baa'), 'negPast', '3p')).toBe('baralilla');
	});
	it('builds written forms', () => {
		expect(conjugateWritten(verbById('maaDu'), 'nonpast', '1s')).toBe('maaDutteene');
		expect(conjugateWritten(verbById('maaDu'), 'continuous', '1s')).toBe('maaDuttiddeene');
		expect(conjugateWritten(verbById('baa'), 'past', '3m')).toBe('bandanu');
	});
	it('builds non-finite forms', () => {
		expect(nf('polite', 'baa')).toBe('banni');
		expect(nf('must', 'tinnu')).toBe('tinbeeku');
		expect(nf('cond', 'baa')).toBe('bandre');
		expect(nf('hort', 'hoogu')).toBe('hoogooNa');
		expect(nf('cannot', 'baa')).toBe('barakke aagalla');
	});
});

describe('nouns', () => {
	it('declines by class', () => {
		expect(decline(nounById('mane')).spoken.loc).toBe('maneli');
		expect(decline(nounById('mane')).written.loc).toBe('maneyalli');
		expect(decline(nounById('pustaka')).spoken.dat).toBe('pustakakke');
		expect(decline(nounById('uuru')).spoken.dat).toBe('uurige');
		expect(decline(nounById('uuru')).spoken.abl).toBe('uurinda');
		expect(decline(nounById('amma')).spoken.dat).toBe('ammange');
		expect(decline(nounById('amma')).written.dat).toBe('ammanige');
	});
	it('builds numbers', () => {
		expect(numberWord(7)).toBe('eeLu');
		expect(numberWord(13)).toBe('hadimuuru');
		expect(numberWord(21)).toBe('ippattondu');
		expect(numberWord(24)).toBe('ippatnaalku');
		expect(numberWord(99)).toBe('tombattombattu');
		expect(numberWord(100)).toBe('nuuru');
		expect(numberWord(150)).toBe('nuura aivattu');
	});
});
