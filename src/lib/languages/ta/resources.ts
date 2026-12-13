import type { Phrase, Resource } from '#lib/core/types.ts';

/** Works the Tamil course is modelled on. Exercises are original. */
export const resources: Resource[] = [
	{
		id: 'schiffman-ta',
		title: 'A Reference Grammar of Spoken Tamil',
		author: 'Harold F. Schiffman',
		kind: 'reference',
		year: '1999',
		why: 'The standard grammar of colloquial (spoken) Tamil rather than the literary language. Verb classes, the spoken endings (-een, -iinga, -aanga) and stem forms in this course follow it.'
	},
	{
		id: 'asher',
		title: 'Tamil (Descriptive Grammars)',
		author: 'R. E. Asher',
		kind: 'reference',
		year: '1982',
		why: 'Comprehensive descriptive grammar covering case, dative subjects, modality, negation and clause linking; cited in unit notes for further reading.'
	},
	{
		id: 'colloquial-tamil',
		title: 'Colloquial Tamil',
		author: 'R. E. Asher & E. Annamalai',
		kind: 'textbook',
		year: '2002',
		why: 'A complete beginner’s course in spoken Tamil with dialogues; its situational lessons inspired the real-life units here.'
	},
	{
		id: 'tamilvu',
		title: 'Tamil Virtual Academy',
		author: 'Government of Tamil Nadu',
		kind: 'course',
		url: 'https://www.tamilvu.org',
		why: 'Free graded courses in reading and writing Tamil script, from primers upwards — a good next step after the Reading course here.'
	},
	{
		id: 'crea',
		title: 'Cre-A Dictionary of Contemporary Tamil (க்ரியாவின் தற்காலத் தமிழ் அகராதி)',
		author: 'Cre-A',
		kind: 'dictionary',
		year: '1992',
		why: 'The dictionary of modern Tamil as actually used, including common spoken forms.'
	},
	{
		id: 'lexicon',
		title: 'Tamil Lexicon',
		author: 'University of Madras',
		kind: 'dictionary',
		year: '1924–36',
		why: 'The great historical dictionary, searchable online through the University of Chicago’s Digital Dictionaries of South Asia.'
	},
	{
		id: 'duolingo',
		title: 'Duolingo (exercise formats)',
		author: 'Duolingo',
		kind: 'app',
		why: 'There’s no Duolingo Tamil course; the word tiles, listen-and-choose, matching and speaking exercise formats are borrowed from it.'
	},
	{
		id: 'media',
		title: 'Tamil films, FM radio and YouTube',
		author: '—',
		kind: 'media',
		why: 'Tamil cinema dialogue is in exactly the spoken register taught here. Turn on Tamil subtitles to practise reading as you listen.'
	}
];

const P = (r: string, en: string): Phrase => ({ r, en });

export const phrasebook: { title: string; items: Phrase[] }[] = [
	{
		title: 'Essentials',
		items: [
			P('vaNakkam', 'hello'),
			P('eppaDi irukkiinga?', 'how are you?'),
			P('nallaa irukkeen', 'I’m fine'),
			P('nanRi', 'thank you'),
			P('mannichchiDunga', 'sorry / excuse me'),
			P('paravaalla', 'no problem'),
			P('aamaa / illa', 'yes / no'),
			P('sari', 'OK'),
			P('enakku theriyaadhu', 'I don’t know'),
			P('puriyala', 'I don’t understand'),
			P('konjam medhuvaa peesunga', 'please speak slowly'),
			P('thirumbi sollunga', 'please say it again'),
			P('idhukku thamizhla enna solluvaanga?', 'what’s this called in Tamil?'),
			P('enakku thamizh konjam theriyum', 'I know a little Tamil')
		]
	},
	{
		title: 'Getting around',
		items: [
			P('… kku varuviingaLaa?', 'will you go to …? (to an auto driver)'),
			P('miiTTar pooDunga', 'put the meter on'),
			P('evLoo aagum?', 'how much will it be?'),
			P('valadhu pakkam thirumbunga', 'turn right'),
			P('iDadhu pakkam thirumbunga', 'turn left'),
			P('neeraa poonga', 'go straight'),
			P('inga niRutthunga', 'stop here'),
			P('… enga irukku?', 'where is …?'),
			P('evLoo duuram?', 'how far?')
		]
	},
	{
		title: 'Food & shopping',
		items: [
			P('idhu evLoo?', 'how much is this?'),
			P('romba jaasthi', 'too expensive'),
			P('konjam kammi paNNunga', 'reduce it a bit'),
			P('oru kaapi kuDunga', 'one coffee, please'),
			P('kaaram kammiyaa', 'less spicy'),
			P('paarsal', 'takeaway'),
			P('bil kuDunga', 'the bill, please'),
			P('poodhum', 'enough'),
			P('saapTiingaLaa?', 'have you eaten?')
		]
	},
	{
		title: 'Help & health',
		items: [
			P('konjam udhavi paNRiingaLaa?', 'could you help?'),
			P('enakku oDambu sari illa', 'I’m not feeling well'),
			P('enakku kaaychchal', 'I have a fever'),
			P('aaspatthiri enga irukku?', 'where is the hospital?'),
			P('pooliis', 'police'),
			P('en foon kaaNaama pooyiDuchchu', 'I lost my phone')
		]
	}
];
