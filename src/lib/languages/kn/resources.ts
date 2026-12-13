import type { Phrase, Resource } from '#lib/core/types.ts';

/**
 * Works the curriculum is modelled on. Exercises in this app are original; they follow the
 * sequencing and grammatical analysis of these sources rather than reproducing their text.
 */
export const resources: Resource[] = [
	{
		id: 'schiffman',
		title: 'A Reference Grammar of Spoken Kannada',
		author: 'Harold F. Schiffman',
		kind: 'reference',
		year: '1983',
		why: 'The standard description of colloquial (Bengaluru/Mysuru) Kannada rather than the written language. The verb classes, spoken endings (-tiini, -tiiri) and tense stems used throughout this course follow its analysis.'
	},
	{
		id: 'sridhar',
		title: 'Kannada (Routledge Descriptive Grammars)',
		author: 'S. N. Sridhar',
		kind: 'reference',
		year: '1990',
		why: 'Comprehensive grammar covering case, dative subjects, relative participles, modality and clause linking. Unit notes cite its sections so you can read further.'
	},
	{
		id: 'mccormack',
		title: 'Kannada: A Cultural Introduction to the Spoken Styles of the Language',
		author: 'William McCormack',
		kind: 'textbook',
		year: '1966',
		why: 'An early course built around spoken Kannada and its social registers — the origin of the “speak colloquial, read formal” approach.'
	},
	{
		id: 'kannada-kali',
		title: 'Kannada Kali',
		author: 'Lingadevaru Halemane / Kannada Development Authority, Karnataka',
		kind: 'course',
		why: 'The Karnataka government’s course for non-Kannadigas, taught in workplaces and colleges. Its lesson order (greetings → numbers → present → past → requests) shaped the unit sequence here.'
	},
	{
		id: 'kannadagottilla',
		title: 'Kannada Gottilla',
		author: 'kannadagottilla.com',
		kind: 'website',
		url: 'https://kannadagottilla.com',
		why: 'Popular site for situational spoken Kannada (autos, shops, offices). Good source of everyday phrases as actually used in Bengaluru.'
	},
	{
		id: 'alar',
		title: 'Alar — Kannada–English dictionary',
		author: 'V. Krishna (digitised by Kailash Nadh)',
		kind: 'dictionary',
		url: 'https://alar.ink',
		why: 'Free, searchable, 150,000-entry dictionary. Use it to look up any word you meet.'
	},
	{
		id: 'kittel',
		title: 'A Kannada-English Dictionary',
		author: 'Ferdinand Kittel',
		kind: 'dictionary',
		year: '1894',
		why: 'The classic historical dictionary; useful for etymology and older/formal vocabulary.'
	},
	{
		id: 'ciil',
		title: 'Bharatavani / CIIL Kannada learning materials',
		author: 'Central Institute of Indian Languages, Mysuru',
		kind: 'course',
		url: 'https://bharatavani.in',
		why: 'Government institute materials, including primers and graded readers, for when you move on to the script and written Kannada.'
	},
	{
		id: 'duolingo',
		title: 'Duolingo (exercise formats)',
		author: 'Duolingo',
		kind: 'app',
		why: 'Duolingo has no Kannada course, but this app borrows its exercise formats: word-tile sentence building, listen-and-choose, match pairs, speaking prompts and spaced review of mistakes.'
	},
	{
		id: 'media',
		title: 'Listening practice: Kannada films, FM radio and YouTube',
		author: '—',
		kind: 'media',
		why: 'Once you’re past Unit 10, shadow short clips: Bengaluru FM stations and Kannada YouTube vlogs use exactly the colloquial register taught here.'
	}
];

const P = (r: string, en: string): Phrase => ({ r, en });

export const phrasebook: { title: string; items: Phrase[] }[] = [
	{
		title: 'Essentials',
		items: [
			P('namaskaara', 'hello'),
			P('heegiddiira?', 'how are you?'),
			P('chennaagiddiini', 'I’m fine'),
			P('dhanyavaada', 'thank you'),
			P('kShamisi', 'sorry / excuse me'),
			P('paravaagilla', 'no problem'),
			P('houdu / illa', 'yes / no'),
			P('sari', 'OK'),
			P('gottilla', 'I don’t know'),
			P('artha aagalla', 'I don’t understand'),
			P('swalpa nidhaanavaagi maataaDi', 'please speak slowly'),
			P('innond sala heeLi', 'please say it again'),
			P('idakke kannaDadalli eenu antaare?', 'what’s this called in Kannada?'),
			P('nange kannaDa swalpa swalpa barutte', 'I know a little Kannada')
		]
	},
	{
		title: 'Getting around',
		items: [
			P('… ge bartiiraa?', 'will you go to …? (to an auto driver)'),
			P('miiTar haaki', 'put the meter on'),
			P('eShTu aagatte?', 'how much will it be?'),
			P('balakke tirugi', 'turn right'),
			P('eDakke tirugi', 'turn left'),
			P('neeravaagi hoogi', 'go straight'),
			P('illi nilsi', 'stop here'),
			P('… elli ide?', 'where is …?'),
			P('eShTu duura?', 'how far?'),
			P('bas stop elli?', 'where’s the bus stop?')
		]
	},
	{
		title: 'Food & shopping',
		items: [
			P('idu eShTu?', 'how much is this?'),
			P('tumba jaasti', 'too expensive'),
			P('swalpa kammi maaDi', 'reduce it a bit'),
			P('ondu kaafi koDi', 'one coffee, please'),
			P('tumba khaara beeDa', 'not too spicy'),
			P('paarsal', 'takeaway'),
			P('bil koDi', 'the bill, please'),
			P('saaku', 'enough'),
			P('uuTa aaytaa?', 'have you eaten?')
		]
	},
	{
		title: 'Help & health',
		items: [
			P('swalpa sahaaya maaDtiiraa?', 'could you help?'),
			P('nange hushaaru illa', 'I’m not feeling well'),
			P('nange jvara ide', 'I have a fever'),
			P('aaspatre elli ide?', 'where is the hospital?'),
			P('poolis', 'police'),
			P('nanna foonu kaLedu hooytu', 'I lost my phone')
		]
	}
];
