import type { LanguagePack } from '#lib/core/types.ts';
import { devanagariFallback, kannadaScript } from './script';
import { conversations, talkDrill } from './conversations.ts';
import { drills } from './drills';
import { paradigms } from './paradigms';
import { phrasebook, resources } from './resources';
import { beingHaving, greetings, shopping, sounds, thisThat } from './units/foundations';
import { feelings, negation, objects, places, presentTense } from './units/core';
import { commands, continuous, modals, pastNegative, pastTense } from './units/tenses';
import { joining, realLife, relatives } from './units/connecting';

export const kannada: LanguagePack = {
	code: 'kn',
	name: 'Kannada',
	nativeName: 'ಕನ್ನಡ',
	speechLang: 'kn-IN',
	speechFallback: devanagariFallback,
	tagline: 'Spoken Kannada as it’s used in Bengaluru and Mysuru — grammar first, not phrase lists.',
	register: 'Colloquial Bengaluru/Mysuru Kannada, with the written standard shown as “formal”.',
	script: kannadaScript,
	units: [
		sounds,
		greetings,
		thisThat,
		beingHaving,
		shopping,
		presentTense,
		negation,
		places,
		objects,
		feelings,
		pastTense,
		pastNegative,
		continuous,
		commands,
		modals,
		joining,
		relatives,
		realLife
	],
	drills: [...drills, talkDrill],
	conversations,
	paradigms,
	resources,
	phrasebook
};
