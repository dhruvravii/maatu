import type { LanguagePack } from '#lib/core/types.ts';
import { hindiFallback, tamilScript } from './script.ts';
import { conversations, talkDrill } from './conversations.ts';
import { drills } from './drills.ts';
import { paradigms } from './paradigms.ts';
import { reading } from './reading.ts';
import { phrasebook, resources } from './resources.ts';
import { beingHaving, greetings, shopping, sounds, thisThat } from './units/foundations.ts';
import { feelings, futureNegation, pastTense, places, presentTense } from './units/core.ts';
import { joining, realLife, requests } from './units/connecting.ts';

export const tamil: LanguagePack = {
	code: 'ta',
	name: 'Tamil',
	nativeName: 'தமிழ்',
	speechLang: 'ta-IN',
	speechFallback: hindiFallback,
	tagline: 'Spoken Tamil first — plus a full course in reading Tamil script, from first letters to street signs.',
	register: 'Standard colloquial (Chennai) Tamil, with written/literary Tamil shown as “formal”.',
	script: tamilScript,
	units: [sounds, greetings, thisThat, beingHaving, shopping, presentTense, pastTense, futureNegation, places, feelings, requests, joining, realLife],
	drills: [...drills, talkDrill],
	conversations,
	paradigms,
	resources,
	phrasebook,
	reading
};
