import { describe, expect, it } from 'vitest';
import { toNative } from '../script';
import { conjugate, conjugateWritten, NON_FINITE, verbById } from './verbs';
import { numberWord } from './nouns';

const nf = (id: string, verb: string) => NON_FINITE.find((f) => f.id === id)!.form(verbById(verb));

describe('tamil verbs', () => {
	it('builds spoken present', () => {
		expect(conjugate(verbById('vaa'), 'present', '1s')).toBe('vareen');
		expect(conjugate(verbById('poo'), 'present', '1s')).toBe('pooReen');
		expect(toNative(conjugate(verbById('poo'), 'present', '1s'))).toBe('போறேன்');
		expect(conjugate(verbById('paNNu'), 'present', '2p')).toBe('paNRiinga');
		expect(toNative(conjugate(verbById('paNNu'), 'present', '1s'))).toBe('பண்றேன்');
		expect(conjugate(verbById('paaru'), 'present', '3m')).toBe('paakkuRaan');
		expect(conjugate(verbById('iru'), 'present', '3n')).toBe('irukku');
	});
	it('builds past, future and negatives', () => {
		expect(conjugate(verbById('vaa'), 'past', '1s')).toBe('vandheen');
		expect(toNative(conjugate(verbById('vaa'), 'past', '1s'))).toBe('வந்தேன்');
		expect(conjugate(verbById('poo'), 'past', '3n')).toBe('poochchu');
		expect(conjugate(verbById('saapDu'), 'past', '2p')).toBe('saapTiinga');
		expect(conjugate(verbById('vaa'), 'future', '1s')).toBe('varuveen');
		expect(conjugate(verbById('vaa'), 'future', '3n')).toBe('varum');
		expect(conjugate(verbById('vaa'), 'negPast', '1s')).toBe('varala');
		expect(conjugate(verbById('vaa'), 'negFuture', '1s')).toBe('vara maaTTeen');
		expect(conjugate(verbById('vaa'), 'negFuture', '3n')).toBe('varaadhu');
		expect(conjugate(verbById('vaa'), 'perfect', '1s')).toBe('vandhirukkeen');
		expect(conjugate(verbById('poo'), 'perfect', '1s')).toBe('pooyirukkeen');
	});
	it('builds written forms', () => {
		expect(conjugateWritten(verbById('vaa'), 'present', '1s')).toBe('varugiReen');
		expect(toNative('varugiReen')).toBe('வருகிறேன்');
		expect(conjugateWritten(verbById('paNNu'), 'past', '3p')).toBe('seydhaargaL');
	});
	it('builds non-finite forms', () => {
		expect(nf('polite', 'vaa')).toBe('vaanga');
		expect(nf('polite', 'poo')).toBe('poonga');
		expect(nf('must', 'poo')).toBe('poogaNum');
		expect(nf('hort', 'poo')).toBe('poolaam');
		expect(nf('prohPolite', 'vaa')).toBe('varaadhiinga');
		expect(nf('cond', 'vaa')).toBe('vandhaa');
		expect(toNative(nf('prohPolite', 'vaa'))).toBe('வராதீங்க');
	});
});

describe('tamil numbers', () => {
	it('builds spoken numbers', () => {
		expect(numberWord(3)).toBe('muuNu');
		expect(toNative(numberWord(3))).toBe('மூணு');
		expect(numberWord(12)).toBe('panneNDu');
		expect(numberWord(21)).toBe('irubatthi oNNu');
		expect(numberWord(100)).toBe('nuuRu');
		expect(numberWord(150)).toBe('nuutthi ambadhu');
	});
});
