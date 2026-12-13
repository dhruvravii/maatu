import type { Unit } from '#lib/core/types.ts';
import {
	build, choose, dialogue, dictate, ex, fill, h, line, list, listen, match, meaning, p, para, say, speak, table, tip, transform, translate, w, you
} from './helpers';

export const presentTense: Unit = {
	id: 'present',
	title: 'Present-future tense',
	subtitle: 'One tense for “I do” and “I will do”; person endings; dropping pronouns',
	sources: [
		{ resource: 'schiffman', where: 'Ch. 5, non-past tense' },
		{ resource: 'sridhar', where: '§2.1.3.1 tense' },
		{ resource: 'kannada-kali', where: 'Lessons 7–8' }
	],
	notes: [
		h('One form, two meanings'),
		para('Kannada’s *non-past* covers both habitual present (“I go to work every day”) and future (“I’ll go tomorrow”). Context — or a time word like {{naaLe}} (tomorrow) — decides. For “right now” there’s a separate continuous form (Unit 13).'),
		ex(p('naanu dina aafiisige hoogtiini', 'I go to the office every day'), p('naanu naaLe aafiisige hoogtiini', 'I will go to the office tomorrow')),
		h('How it’s built: stem + t + person ending'),
		para('Take the verb stem (dictionary form minus the final -u), add **-t-**, then an ending that agrees with the subject. The verb always comes **last** in the sentence.'),
		table(
			['subject', 'ending', 'maaDu (do)', 'hoogu (go)', 'baa (come)'],
			[
				['naanu', '-tiini', 'maaDtiini', 'hoogtiini', 'bartiini'],
				['niinu', '-tiiya', 'maaDtiiya', 'hoogtiiya', 'bartiiya'],
				['avnu', '-taane', 'maaDtaane', 'hoogtaane', 'bartaane'],
				['avLu', '-taaLe', 'maaDtaaLe', 'hoogtaaLe', 'bartaaLe'],
				['adu', '-atte', 'maaDatte', 'hoogatte', 'barutte'],
				['naavu', '-tiivi', 'maaDtiivi', 'hoogtiivi', 'bartiivi'],
				['niivu', '-tiiri', 'maaDtiiri', 'hoogtiiri', 'bartiiri'],
				['avru', '-taare', 'maaDtaare', 'hoogtaare', 'bartaare']
			],
			[1, 2, 3, 4]
		),
		tip('The written standard inserts -utt-: maaDutteene, hoogutteene. You’ll see these in books and hear them on the news; in conversation they sound stiff.'),
		h('Drop the pronoun'),
		para('Because the ending shows who’s acting, pronouns are usually dropped: {{naaLe bartiini}} = “I’ll come tomorrow”.'),
		h('Word order: subject – time – place – object – verb'),
		ex(
			p('naanu naaLe maisuurige hoogtiini', 'I’ll go to Mysuru tomorrow', { lit: 'I tomorrow Mysuru-to go-will' }),
			p('avLu dina beLigge kaafi kuDitaaLe', 'She drinks coffee every morning'),
			p('niivu kannaDa maataaDtiiraa?', 'Do you speak Kannada?')
		),
		tip('Use the Conjugator to see any verb in every tense, and the Conjugation drill for unlimited practice.')
	],
	dialogue: dialogue(
		'Weekend plans',
		'Two colleagues chat on Friday.',
		line('Deepa', 'naaLe eenu maaDtiiya?', 'What are you doing tomorrow?'),
		you('naaLe maisuurige hoogtiini.', 'Tomorrow I’m going to Mysuru.', ['ninne maisuurige hoogtiini.', 'naaLe maisuurige hoogtaane.']),
		line('Deepa', 'bassalli hoogtiiyaa?', 'Are you going by bus?'),
		you('illa, Trainalli hoogtiini. niinu?', 'No, I’m going by train. You?', ['illa, Trainalli hoogtiiya. niinu?', 'houdu, Trainalli hoogtaare.']),
		line('Deepa', 'naanu maneli irtiini. amma bartaare.', 'I’ll stay home. Mum is coming.'),
		you('sari, soomavaara sigooNa!', 'OK, see you Monday!', ['sari, soomavaara sigtaane!', 'sari, ninne sigooNa!'])
	),
	lessons: [
		{
			id: 'present-1',
			title: 'I go, you come',
			vocab: [
				w('hoogtiini', 'I go / will go', 'verb', { formal: 'hoogutteene' }),
				w('bartiini', 'I come / will come', 'verb', { formal: 'barutteene' }),
				w('maaDtiini', 'I do / will do', 'verb', { formal: 'maaDutteene' }),
				w('naaLe', 'tomorrow', 'adv'),
				w('ivattu', 'today', 'adv'),
				w('dina', 'every day; day', 'adv'),
				w('kelsa', 'work; job', 'noun', { formal: 'kelasa' }),
				w('eenu maaDtiiri?', 'What do you do? (polite)', 'phrase'),
				w('ellige', 'to where', 'question'),
				w('yaavaaga', 'when', 'question')
			],
			exercises: [
				choose(p('naanu naaLe hoogtiini', 'I will go tomorrow'), ['naanu naaLe hoogtaane', 'niinu naaLe hoogtiini', 'naanu naaLe hoogtiiri']),
				choose(p('avnu bartaane', 'He will come'), ['avnu bartaaLe', 'avnu bartiini', 'avnu barutte']),
				fill('avLu ivattu ___', 'bartaaLe', ['bartaaLe', 'bartaane', 'bartiini'], 'She is coming today.'),
				fill('naavu dina kelsa ___', 'maaDtiivi', ['maaDtiivi', 'maaDtiini', 'maaDtaare'], 'We work every day.'),
				fill('niivu yaavaaga ___?', 'bartiiri', ['bartiiri', 'bartiiya', 'bartaare'], 'When will you come? (polite)'),
				build(p('naanu naaLe aafiisige hoogtiini', 'I will go to the office tomorrow'), ['hoogtaane', 'ninne']),
				build(p('niivu eenu kelsa maaDtiiri?', 'What work do you do?'), ['maaDtiini', 'yaaru']),
				transform('Change the subject to avru (they)', p('naanu naaLe bartiini', 'I’ll come tomorrow'), p('avru naaLe bartaare', 'They’ll come tomorrow'), ['avru naaLe bartiini', 'avru naaLe bartaane']),
				transform('Change the subject to niivu', p('avnu ellige hoogtaane?', 'Where will he go?'), p('niivu ellige hoogtiiri?', 'Where will you go?'), ['niivu ellige hoogtaane?', 'niivu ellige hoogtiiya?']),
				listen(p('ivattu bartiini', 'I’ll come today'), ['I came today', 'He’ll come today', 'I’ll come tomorrow'], {
					explain: 'No pronoun, but -tiini tells you it’s “I”.'
				}),
				say(p('naanu naaLe bartiini', 'I will come tomorrow', { alt: ['naaLe bartiini'] })),
				speak(p('niivu ellige hoogtiiri?', 'Where will you go?'))
			]
		},
		{
			id: 'present-2',
			title: 'Daily routine',
			vocab: [
				w('eeLtiini', 'I get up', 'verb'),
				w('tintiini', 'I eat', 'verb', { formal: 'tinnutteene' }),
				w('kuDitiini', 'I drink', 'verb', { formal: 'kuDiyutteene' }),
				w('malagtiini', 'I sleep', 'verb'),
				w('maataaDtiini', 'I speak', 'verb'),
				w('beLigge', 'in the morning', 'adv'),
				w('raatri', 'at night', 'adv'),
				w('gaNTege', 'at … o’clock', 'phrase'),
				w('tiNDi', 'breakfast; snack', 'noun'),
				w('yaavaagluu', 'always', 'adv'),
				w('kelavu sala', 'sometimes', 'adv')
			],
			exercises: [
				choose(p('naanu beLigge aaru gaNTege eeLtiini', 'I get up at six in the morning'), ['naanu beLigge aaru gaNTege eeLtaane', 'naanu raatri aaru gaNTege eeLtiini', 'naanu beLigge eeLu gaNTege eeLtiini']),
				fill('avru raatri hattu gaNTege ___', 'malagtaare', ['malagtaare', 'malagtiini', 'malagatte'], 'They sleep at 10 at night.'),
				fill('bassu ombattu gaNTege ___', 'barutte', ['barutte', 'bartaane', 'bartiini'], 'The bus comes at nine.', {
					explain: 'Things (adu) take -atte; baa is irregular: barutte.'
				}),
				build(p('naanu dina beLigge kaafi kuDitiini', 'I drink coffee every morning'), ['kuDitaane', 'raatri']),
				build(p('niivu kannaDa maataaDtiiraa?', 'Do you speak Kannada?'), ['maataaDtiini', 'eenu']),
				transform('Make it a question', p('niivu tiNDi tintiiri', 'You eat breakfast'), p('niivu tiNDi tintiiraa?', 'Do you eat breakfast?'), ['niivu tiNDi tintiiri eenu?', 'tiNDi tintiiraa niivu eenu?']),
				meaning(p('naanu kelavu sala kannaDa maataaDtiini', 'I sometimes speak Kannada'), ['I always speak Kannada', 'I never speak Kannada', 'I will speak Kannada tomorrow']),
				match(p('eeLtiini', 'I get up'), p('tintiini', 'I eat'), p('kuDitiini', 'I drink'), p('malagtiini', 'I sleep')),
				translate(p('avLu yaavaagluu kaafi kuDitaaLe', 'She always drinks coffee')),
				say(p('naanu swalpa swalpa kannaDa maataaDtiini', 'I speak a little Kannada')),
				speak(p('naanu dina beLigge kaafi kuDitiini', 'I drink coffee every morning')),
				dictate(p('avru naaLe bartaare', 'They will come tomorrow'))
			]
		}
	],
	drills: ['conjugation']
};

export const negation: Unit = {
	id: 'negation',
	title: 'Saying no',
	subtitle: 'alla vs illa, and the one-size-fits-all negative -alla',
	sources: [
		{ resource: 'sridhar', where: '§1.11 negation' },
		{ resource: 'schiffman', where: 'Ch. 6, negative verbs' }
	],
	notes: [
		h('Three negatives'),
		table(
			['word', 'meaning', 'example'],
			[
				['alla', 'is not (identity)', 'idu nanna mane alla — this isn’t my house'],
				['illa', 'isn’t there; didn’t', 'duDDu illa — there’s no money'],
				['-alla on a verb', 'don’t / won’t', 'naanu baralla — I won’t come']
			],
			[0]
		),
		h('Present-future negative: infinitive + -lla'),
		para('Take the infinitive (stem + a): {{maaDa}}, {{hooga}}, {{bara}}, {{tinna}} and add **-lla**. The great news: it’s the same for every person.'),
		ex(p('naanu maaMsa tinnalla', 'I don’t eat meat'), p('avnu ivattu baralla', 'He won’t come today'), p('naavu alli hoogalla', 'We don’t / won’t go there')),
		tip('In Bengaluru you’ll also hear -oolla: baroolla, maaDoolla. Both are fine.'),
		h('Useful fixed negatives'),
		ex(
			p('gottilla', 'I don’t know', { lit: 'known-not' }),
			p('beeDa', 'I don’t want it; don’t'),
			p('artha aagalla', 'I don’t understand', { lit: 'meaning doesn’t-happen' }),
			p('paravaagilla', 'never mind; it’s OK')
		)
	],
	dialogue: dialogue(
		'Turning down an invitation',
		'A friend invites you for a film.',
		line('Arun', 'ivattu sinimaage bartiiyaa?', 'Will you come to the film today?'),
		you('illa, ivattu baralla. kelsa ide.', 'No, I won’t come today. I have work.', ['alla, ivattu baralla. kelsa ide.', 'illa, ivattu bartiini. kelsa illa.']),
		line('Arun', 'naaLe?', 'Tomorrow?'),
		you('naaLe bartiini.', 'I’ll come tomorrow.', ['naaLe baralla.', 'naaLe bartaane.']),
		line('Arun', 'sari, TikeT buk maaDtiini.', 'OK, I’ll book tickets.')
	),
	lessons: [
		{
			id: 'negation-1',
			title: 'I don’t, I won’t',
			vocab: [
				w('baralla', 'won’t come; doesn’t come', 'verb', { alt: ['baroolla'], formal: 'baruvudilla' }),
				w('hoogalla', 'won’t go', 'verb', { alt: ['hoogoolla'] }),
				w('tinnalla', 'don’t eat', 'verb'),
				w('maaDalla', 'won’t do', 'verb', { alt: ['maaDoolla'] }),
				w('gottilla', 'don’t know', 'phrase'),
				w('artha aagalla', 'I don’t understand', 'phrase'),
				w('maaMsa', 'meat', 'noun'),
				w('moTTe', 'egg', 'noun')
			],
			exercises: [
				transform('Make it negative', p('naanu naaLe bartiini', 'I’ll come tomorrow'), p('naanu naaLe baralla', 'I won’t come tomorrow'), ['naanu naaLe bartilla', 'naanu naaLe bartiini illa'], {
					explain: 'Infinitive bara + -lla. No person ending.'
				}),
				transform('Make it negative', p('avru maaMsa tintaare', 'They eat meat'), p('avru maaMsa tinnalla', 'They don’t eat meat'), ['avru maaMsa tinnaare', 'avru maaMsa alla']),
				transform('Make it negative', p('avLu kannaDa maataaDtaaLe', 'She speaks Kannada'), p('avLu kannaDa maataaDalla', 'She doesn’t speak Kannada'), ['avLu kannaDa maataaDtaaLe illa', 'avLu kannaDa maataaDallaLe']),
				choose(p('naanu moTTe tinnalla', 'I don’t eat eggs'), ['naanu moTTe tinnilla', 'naanu moTTe tintiini', 'naanu moTTe alla']),
				fill('nange ___', 'gottilla', ['gottilla', 'gottalla', 'gottu alla'], 'I don’t know.'),
				fill('idu nanna foonu ___', 'alla', ['alla', 'illa', 'baralla'], 'This isn’t my phone.'),
				fill('maneli haalu ___', 'illa', ['illa', 'alla', 'tinnalla'], 'There’s no milk at home.'),
				build(p('kShamisi, nange artha aagalla', 'Sorry, I don’t understand'), ['illa', 'gottu']),
				say(p('naanu ivattu hoogalla', 'I won’t go today', { alt: ['ivattu hoogalla'] })),
				listen(p('avnu baralla', 'He won’t come'), ['He’ll come', 'He came', 'He isn’t here']),
				speak(p('kShamisi, nange gottilla', 'Sorry, I don’t know')),
				speak(p('naanu maaMsa tinnalla', 'I don’t eat meat'))
			]
		},
		{
			id: 'negation-2',
			title: 'alla, illa, or -lla?',
			vocab: [
				w('nija', 'true', 'adj'),
				w('suLLu', 'lie; false', 'noun'),
				w('kaShTa', 'difficult', 'adj'),
				w('sulabha', 'easy', 'adj'),
				w('sari illa', 'not right; not well', 'phrase'),
				w('chennaagilla', 'not good; not nice', 'phrase'),
				w('chennaagide', 'it’s good / nice', 'phrase')
			],
			exercises: [
				choose(p('kannaDa kaShTa alla', 'Kannada isn’t difficult'), ['kannaDa kaShTa illa', 'kannaDa kaShTalla illa', 'kannaDa kaShTa baralla'], {
					explain: 'Saying what something is (or isn’t) → alla.'
				}),
				choose(p('idu chennaagilla', 'This isn’t good'), ['idu chennaagi alla', 'idu chennaagalla', 'idu chennaagide']),
				fill('adu nija ___, suLLu', 'alla', ['alla', 'illa', 'gottilla'], 'That isn’t true, it’s a lie.'),
				fill('avru ivattu aafiisalli ___', 'illa', ['illa', 'alla', 'idaare alla'], 'They aren’t at the office today.'),
				fill('naanu alli ___', 'hoogalla', ['hoogalla', 'hoogilla', 'hoogtiini alla'], 'I don’t go there.'),
				match(p('nija', 'true'), p('suLLu', 'lie'), p('kaShTa', 'difficult'), p('sulabha', 'easy')),
				meaning(p('nanna aaroogya sari illa', 'I’m not well'), ['My health is great', 'I am not a doctor', 'It isn’t right']),
				transform('Make it negative', p('uuTa chennaagide', 'The food is good'), p('uuTa chennaagilla', 'The food isn’t good'), ['uuTa chennaagi alla', 'uuTa chennaagalla']),
				say(p('kannaDa kaShTa alla', 'Kannada isn’t difficult')),
				translate(p('avnu nanna aNNa alla', 'He is not my elder brother', { altEn: ['he isnt my older brother'] })),
				speak(p('idu sari illa', 'This isn’t right')),
				speak(p('kannaDa kaShTa alla, sulabha', 'Kannada isn’t difficult, it’s easy'))
			]
		}
	],
	drills: ['negation']
};

export const places: Unit = {
	id: 'places',
	title: 'Going places',
	subtitle: 'Dative -ge/-kke “to”, locative -alli “in”, ablative -inda “from”',
	sources: [
		{ resource: 'sridhar', where: '§2.1.1.4 case' },
		{ resource: 'schiffman', where: 'Ch. 2, nominal morphology' },
		{ resource: 'kannadagottilla', where: 'Auto-rickshaw Kannada' }
	],
	notes: [
		h('Endings, not prepositions'),
		para('Where English says *to / in / from* before a noun, Kannada adds an ending after it.'),
		table(
			['noun', 'to (-ge / -kke)', 'in, at (-alli)', 'from (-inda)'],
			[
				['mane (home)', 'manege', 'maneli', 'maneyinda'],
				['uuru (town)', 'uurige', 'uuralli', 'uurinda'],
				['aafiisu (office)', 'aafiisige', 'aafiisalli', 'aafiisinda'],
				['bengaLuuru', 'bengaLuurige', 'bengaLuuralli', 'bengaLuurinda'],
				['angaDi (shop)', 'angaDige', 'angaDiyalli', 'angaDiyinda'],
				['kelsa (work)', 'kelsakke', 'kelsadalli', 'kelsadinda']
			],
			[0, 1, 2, 3]
		),
		list(
			'Nouns ending in **-u** drop it: uuru → uurige, uuralli.',
			'Nouns ending in **-a** take -kke and -d-: kelsa → kelsakke, kelsadalli.',
			'Nouns ending in **-e / -i** take -ge and a y-glide: angaDi → angaDige, angaDiyalli. In speech, -e + alli shortens: maneli, shaaleli.'
		),
		h('Question words follow the same pattern'),
		ex(p('ellige?', 'to where?'), p('elli?', 'where?'), p('ellinda?', 'from where?'), p('illige / allige', 'to here / to there')),
		h('In an auto'),
		ex(
			p('jayanagarakke bartiiraa?', 'Will you come to Jayanagar?'),
			p('miiTar haaki', 'Please put the meter on'),
			p('balakke tirugi', 'Turn right'),
			p('eDakke tirugi', 'Turn left'),
			p('neeravaagi hoogi', 'Go straight'),
			p('illi nilsi', 'Stop here')
		)
	],
	dialogue: dialogue(
		'Taking an auto',
		'You flag down an auto-rickshaw near MG Road.',
		you('indiraanagarakke bartiiraa?', 'Will you come to Indiranagar?', ['indiraanagaradalli bartiiraa?', 'indiraanagarakke hoogtiini?']),
		line('Driver', 'bartiini, kuutkoLLi.', 'I’ll come, sit.'),
		you('miiTar haaki.', 'Put the meter on, please.', ['miiTar koDi.', 'miiTar beeDa.']),
		line('Driver', 'miiTar kelsa maaDalla. nuura aivattu aagatte.', 'The meter doesn’t work. It’ll be 150.'),
		you('tumba jaasti. nuuru koDtiini.', 'Too much. I’ll give 100.', ['tumba kammi. nuuru koDi.', 'sari, nuura aivattu beeDa.']),
		line('Driver', 'sari, banni.', 'OK, come.'),
		you('mundina signalalli balakke tirugi.', 'Turn right at the next signal.', ['mundina signalge eDakke tirugi.', 'mundina signalinda balakke.']),
		you('illi nilsi. dhanyavaada!', 'Stop here. Thanks!', ['alli nilsi. dhanyavaada!', 'illi tirugi. dhanyavaada!'])
	),
	lessons: [
		{
			id: 'places-1',
			title: 'To and in',
			vocab: [
				w('ellige', 'to where', 'question'),
				w('manege', 'to home', 'phrase'),
				w('maneli', 'at home', 'phrase', { formal: 'maneyalli' }),
				w('aafiisige', 'to the office', 'phrase'),
				w('uuru', 'town; hometown', 'noun'),
				w('angaDi', 'shop', 'noun'),
				w('maarkeT', 'market', 'noun'),
				w('shaale', 'school', 'noun'),
				w('aaspatre', 'hospital', 'noun'),
				w('ellide?', 'where is it?', 'phrase', { formal: 'elli ide?' })
			],
			exercises: [
				choose(p('naanu manege hoogtiini', 'I’m going home'), ['naanu maneli hoogtiini', 'naanu maneyinda hoogtiini', 'naanu mane hoogtiini']),
				choose(p('appa aafiisalli idaare', 'Dad is at the office'), ['appa aafiisige idaare', 'appa aafiisinda idaare', 'appa aafiisu idaare']),
				fill('makkaLu ___ hoogtaare', 'shaalege', ['shaalege', 'shaaleli', 'shaaleyinda'], 'The children go to school.'),
				fill('nanna uuru ___ ide', 'karnaaTakadalli', ['karnaaTakadalli', 'karnaaTakakke', 'karnaaTakadinda'], 'My hometown is in Karnataka.', {
					explain: '-a nouns: -dalli for “in”.'
				}),
				fill('naanu ___ hoogtiini', 'angaDige', ['angaDige', 'angaDiyalli', 'angaDi'], 'I’m going to the shop.'),
				build(p('niivu ellige hoogtiiri?', 'Where are you going?'), ['elli', 'ellinda']),
				build(p('naavu naaLe aaspatrege hoogtiivi', 'We’ll go to the hospital tomorrow'), ['aaspatreli', 'hoogtiini']),
				say(p('aaspatre elli ide?', 'Where is the hospital?', { alt: ['aaspatre ellide?'] })),
				meaning(p('avru maarkeTge hoogtaare', 'They’re going to the market'), ['They are at the market', 'They came from the market', 'Where is the market?']),
				transform('Say “at” instead of “to”', p('manege', 'to home'), p('maneli', 'at home'), ['manege alli', 'maneyinda']),
				speak(p('naanu manege hoogtiini', 'I’m going home')),
				speak(p('niivu ellige hoogtiiri?', 'Where are you going?'))
			]
		},
		{
			id: 'places-2',
			title: 'From, by, and directions',
			vocab: [
				w('ellinda', 'from where', 'question'),
				w('bassu', 'bus', 'noun'),
				w('bassalli', 'by / on the bus', 'phrase'),
				w('balakke', 'to the right', 'adv'),
				w('eDakke', 'to the left', 'adv'),
				w('neeravaagi', 'straight', 'adv'),
				w('tirugi', 'please turn', 'verb'),
				w('nilsi', 'please stop (the vehicle)', 'verb'),
				w('miiTar haaki', 'put the meter on', 'phrase'),
				w('mundina', 'next', 'adj'),
				w('eShTu duura?', 'how far?', 'phrase')
			],
			exercises: [
				choose(p('naanu maisuurinda bartiini', 'I’m coming from Mysuru'), ['naanu maisuurige bartiini', 'naanu maisuuralli bartiini', 'naanu maisuuru bartiini']),
				fill('niivu ___ bartiiri?', 'ellinda', ['ellinda', 'ellige', 'elli'], 'Where are you coming from?'),
				fill('mundina signalalli ___ tirugi', 'balakke', ['balakke', 'balalli', 'balada'], 'Turn right at the next signal.'),
				build(p('illi nilsi', 'Stop here'), ['alli', 'tirugi']),
				build(p('mundina raste eDakke tirugi', 'Turn left at the next road'), ['balakke', 'nilsi']),
				match(p('balakke', 'right'), p('eDakke', 'left'), p('neeravaagi', 'straight'), p('nilsi', 'stop')),
				listen(p('eDakke tirugi', 'Turn left'), ['Turn right', 'Go straight', 'Stop here']),
				listen(p('neeravaagi hoogi', 'Go straight'), ['Turn left', 'Stop here', 'Come back']),
				meaning(p('mejesTik eShTu duura?', 'How far is Majestic?'), ['How much to Majestic?', 'Where is Majestic?', 'Is Majestic near?']),
				say(p('miiTar haaki', 'Please put the meter on')),
				speak(p('illi balakke tirugi', 'Turn right here')),
				speak(p('illi nilsi, dhanyavaada', 'Stop here, thank you'))
			]
		}
	],
	drills: ['cases']
};

export const objects: Unit = {
	id: 'objects',
	title: 'Objects, owners and positions',
	subtitle: 'Accusative -anna, genitive -a/-da, postpositions, jote “with”',
	sources: [
		{ resource: 'sridhar', where: '§2.1.1.4 case; §2.1.4 postpositions' },
		{ resource: 'schiffman', where: 'Ch. 2, oblique stems' }
	],
	notes: [
		h('Accusative: marking the object'),
		para('A specific or human object takes -anna (written -annu). Generic objects usually go unmarked: {{kaafi kuDitiini}} (I drink coffee) but {{aa kaafina kuDi}} (drink that coffee).'),
		ex(p('ammanna keeLtiini', 'I’ll ask Mum'), p('ninnanna nooDtiini', 'I’ll see you'), p('aa pustakana koDi', 'Give that book, please')),
		h('Genitive: of, ’s'),
		para('Possession is shown by the genitive, which also forms the base for most other endings. Pronouns: nanna, ninna, nimma, avna, avLa, avra, namma.'),
		table(
			['noun', 'genitive', 'example'],
			[
				['amma', 'ammana', 'ammana mane — Mum’s house'],
				['sneehita', 'sneehitana', 'sneehitana kaaru — friend’s car'],
				['kannaDa', 'kannaDada', 'kannaDada pustaka — a Kannada book'],
				['mane', 'maneya', 'maneya baagilu — the house’s door'],
				['uuru', 'uurina', 'uurina hesaru — the town’s name']
			],
			[0, 1]
		),
		h('Postpositions: after the noun'),
		para('Position words follow the noun, often without any ending in speech.'),
		table(
			['', '', ''],
			[
				['meele — on, above', 'keLage — under', 'oLage — inside'],
				['horage — outside', 'munde — in front', 'hinde — behind'],
				['hatra — near, with (someone)', 'pakka — next to', 'jote — together with']
			],
			[]
		),
		ex(p('pustaka meeju meele ide', 'The book is on the table'), p('kaaru mane munde ide', 'The car is in front of the house'), p('nanna jote banni', 'Come with me'))
	],
	dialogue: dialogue(
		'Where are my keys?',
		'You’re leaving for work and can’t find your keys.',
		you('amma, nanna kii elli?', 'Mum, where are my keys?', ['amma, ninna kii elli?', 'amma, nanna kii eenu?']),
		line('Amma', 'meeju meele nooDu.', 'Look on the table.'),
		you('meeju meele illa.', 'They’re not on the table.', ['meeju meele alla.', 'meeju keLage ide.']),
		line('Amma', 'ninna chiilada oLage ideyaa?', 'Are they inside your bag?'),
		you('houdu, siktu! dhanyavaada.', 'Yes, found them! Thanks.', ['illa, siktu!', 'houdu, beeDa!'])
	),
	lessons: [
		{
			id: 'objects-1',
			title: 'Whose is it?',
			vocab: [
				w('ammana', 'mother’s', 'noun'),
				w('appana', 'father’s', 'noun'),
				w('sneehitana', 'friend’s', 'noun'),
				w('avra', 'their; his/her (polite)', 'pron'),
				w('namma', 'our', 'pron'),
				w('ammanna', 'mother (as object)', 'noun', { formal: 'ammanannu' }),
				w('jote', 'with; together', 'postp'),
				w('kii', 'key', 'noun')
			],
			exercises: [
				choose(p('idu nanna sneehitana kaaru', 'This is my friend’s car'), ['idu nanna sneehita kaaru', 'idu nanna sneehitage kaaru', 'idu sneehitana nanna kaaru']),
				fill('idu ___ mane', 'ammana', ['ammana', 'amma', 'ammange'], 'This is Mum’s house.'),
				fill('naanu ___ jote bartiini', 'ninna', ['ninna', 'niinu', 'ninge'], 'I’ll come with you.', { explain: 'jote takes the genitive: ninna jote.' }),
				fill('___ keeLi', 'ammanna', ['ammanna', 'ammange', 'amma'], 'Ask Mum.', { explain: 'keeLu (ask) takes the person as object: ammanna.' }),
				build(p('namma mane bengaLuuralli ide', 'Our house is in Bengaluru'), ['nanna', 'bengaLuurige']),
				build(p('nanna jote banni', 'Come with me'), ['ninna', 'hoogi']),
				meaning(p('avra hesaru eenu?', 'What is his/her name? (polite)'), ['What is my name?', 'What are they doing?', 'Who are they?']),
				say(p('idu nanna appana kaaru', 'This is my father’s car')),
				translate(p('naanu ammana jote maarkeTge hoogtiini', 'I go to the market with mother', { altEn: ['I will go to the market with mum', 'I am going to the market with mother'] })),
				speak(p('nanna jote banni', 'Come with me')),
				speak(p('idu yaara mane?', 'Whose house is this?'))
			]
		},
		{
			id: 'objects-2',
			title: 'On, under, inside',
			vocab: [
				w('meele', 'on; above; upstairs', 'postp'),
				w('keLage', 'under; below; downstairs', 'postp'),
				w('oLage', 'inside', 'postp'),
				w('horage', 'outside', 'postp'),
				w('munde', 'in front', 'postp'),
				w('hinde', 'behind', 'postp'),
				w('pakka', 'next to', 'postp'),
				w('meeju', 'table', 'noun'),
				w('bekku', 'cat', 'noun'),
				w('naayi', 'dog', 'noun'),
				w('siktu', 'found it; got it', 'phrase')
			],
			exercises: [
				choose(p('pustaka meeju meele ide', 'The book is on the table'), ['pustaka meeju keLage ide', 'pustaka meejige ide', 'pustaka meeju oLage ide']),
				choose(p('bekku kaaru keLage ide', 'The cat is under the car'), ['bekku kaaru meele ide', 'bekku kaarinda ide', 'bekku kaaru hinde ide']),
				fill('naayi mane ___ ide', 'horage', ['horage', 'horagalli', 'horagge'], 'The dog is outside the house.'),
				fill('bas stop shaale ___ ide', 'munde', ['munde', 'mundinda', 'mundige'], 'The bus stop is in front of the school.'),
				match(p('meele', 'on / above'), p('keLage', 'under'), p('oLage', 'inside'), p('horage', 'outside'), p('hinde', 'behind')),
				build(p('nanna foonu chiilada oLage ide', 'My phone is inside the bag'), ['meele', 'chiila']),
				listen(p('angaDi byaanku pakka ide', 'The shop is next to the bank'), ['The shop is inside the bank', 'The bank is behind the shop', 'There is no bank']),
				meaning(p('avru meele idaare', 'They are upstairs'), ['They are downstairs', 'They are outside', 'They are coming']),
				say(p('kii meeju meele ide', 'The key is on the table')),
				speak(p('naanu horage iddiini', 'I’m outside')),
				speak(p('banni, oLage banni', 'Come, come inside'))
			]
		}
	],
	drills: ['cases', 'pronouns']
};

export const feelings: Unit = {
	id: 'feelings',
	title: 'Feelings, wants and knowing',
	subtitle: 'Dative subjects: “to me hunger is”, “to me Kannada comes”',
	sources: [
		{ resource: 'sridhar', where: '§1.2.1.3 dative subject constructions' },
		{ resource: 'schiffman', where: 'Ch. 9, dative-subject verbs' },
		{ resource: 'kannada-kali', where: 'Lesson 10' }
	],
	notes: [
		h('Things happen *to* you'),
		para('For feelings, sensations, knowledge, wants and likes, Kannada doesn’t say “I am hungry”; it says “**to me** hunger is happening”. The experiencer goes in the dative (-ge), and the verb agrees with the *thing*, not the person.'),
		table(
			['English', 'Kannada', 'literally'],
			[
				['I’m hungry', 'nange hasivu aagtide', 'to-me hunger is-happening'],
				['I know', 'nange gottu', 'to-me known'],
				['I don’t know', 'nange gottilla', 'to-me not-known'],
				['I want coffee', 'nange kaafi beeku', 'to-me coffee needed'],
				['I like dosa', 'nange doose iShTa', 'to-me dosa liked'],
				['I know Kannada', 'nange kannaDa barutte', 'to-me Kannada comes'],
				['I can’t come', 'nange barakke aagalla', 'to-me coming won’t-happen'],
				['I have a headache', 'nange tale nooyutte', 'to-me head aches']
			],
			[1]
		),
		h('Dative pronouns'),
		table(
			['', 'spoken', 'formal'],
			[
				['to me', 'nange', 'nanage'],
				['to you (informal)', 'ninge', 'ninage'],
				['to him', 'avange', 'avanige'],
				['to her', 'avLige', 'avaLige'],
				['to us', 'namge', 'namage'],
				['to you (polite)', 'nimge', 'nimage'],
				['to them', 'avrige', 'avarige']
			],
			[1, 2]
		),
		tip('{{barutte}} literally “comes”: a skill “comes to” you. {{nange iiju barutte}} — I can swim.'),
		para('Common follow-ups: {{saaku}} (enough), {{innu swalpa}} (a little more), {{tumba iShTa}} (love it).')
	],
	dialogue: dialogue(
		'At a friend’s house',
		'Your friend’s mother insists you eat.',
		line('Aunty', 'banni, kuutkoLLi. nimge hasivu aagtideyaa?', 'Come, sit. Are you hungry?'),
		you('houdu, swalpa hasivu aagtide.', 'Yes, I’m a little hungry.', ['houdu, naanu swalpa hasivu.', 'houdu, nanna hasivu iddiini.']),
		line('Aunty', 'nimge doose iShTaanaa?', 'Do you like dosa?'),
		you('tumba iShTa!', 'I love it!', ['tumba beeDa!', 'naanu tumba iShTa!']),
		line('Aunty', 'innu ondu doose beekaa?', 'Want one more dosa?'),
		you('saaku, saaku! tumba chennaagittu.', 'Enough, enough! It was very good.', ['beeku, beeDa!', 'saaku illa! chennaagilla.'])
	),
	lessons: [
		{
			id: 'feelings-1',
			title: 'Hungry, thirsty, tired',
			vocab: [
				w('hasivu', 'hunger', 'noun'),
				w('baayaarike', 'thirst', 'noun'),
				w('nidde', 'sleep', 'noun'),
				w('chaLi', 'cold (weather / feeling)', 'noun'),
				w('sekhe', 'heat; feeling hot', 'noun'),
				w('aayaasa', 'tiredness', 'noun'),
				w('aagtide', 'is happening (I feel …)', 'verb'),
				w('tale nooyutte', 'head aches', 'phrase'),
				w('nange', 'to me', 'pron'),
				w('nimge', 'to you (polite)', 'pron')
			],
			exercises: [
				choose(p('nange hasivu aagtide', 'I’m hungry'), ['naanu hasivu aagtide', 'naanu hasivu iddiini', 'nanna hasivu']),
				choose(p('nange baayaarike aagtide', 'I’m thirsty'), ['nange hasivu aagtide', 'naanu baayaarike', 'nange baayaarike beeku']),
				fill('___ nidde bartide', 'nange', ['nange', 'naanu', 'nanna'], 'I’m sleepy.', { explain: 'Sensations take a dative subject.' }),
				fill('avrige tumba ___ aagtide', 'aayaasa', ['aayaasa', 'nidde', 'tale'], 'They are very tired.'),
				build(p('nimge chaLi aagtideyaa?', 'Are you cold?'), ['niivu', 'iddiiraa']),
				build(p('nange tale nooyutte', 'I have a headache'), ['naanu', 'hasivu']),
				transform('Change to “to her”', p('nange hasivu aagtide', 'I’m hungry'), p('avLige hasivu aagtide', 'She’s hungry'), ['avLu hasivu aagtide', 'avLige hasivu aagtaaLe']),
				match(p('hasivu', 'hunger'), p('baayaarike', 'thirst'), p('nidde', 'sleep'), p('chaLi', 'cold')),
				listen(p('namge sekhe aagtide', 'We feel hot'), ['We feel cold', 'We are tired', 'We are hungry']),
				say(p('nange swalpa aayaasa aagtide', 'I’m a little tired')),
				speak(p('nange hasivu aagtide', 'I’m hungry')),
				speak(p('nimge baayaarike aagtideyaa?', 'Are you thirsty?'))
			]
		},
		{
			id: 'feelings-2',
			title: 'Know, want, like, can',
			vocab: [
				w('gottu', 'known; I know', 'phrase'),
				w('beeku', 'want; need', 'phrase'),
				w('iShTa', 'liked; I like', 'phrase'),
				w('barutte', '(a skill) comes; I can', 'verb'),
				w('baralla', '(a skill) doesn’t come; I can’t', 'verb'),
				w('saaku', 'enough', 'phrase'),
				w('innu swalpa', 'a little more', 'phrase'),
				w('doose', 'dosa', 'noun'),
				w('ingliSh', 'English', 'noun'),
				w('aDige', 'cooking', 'noun')
			],
			exercises: [
				choose(p('nange kannaDa swalpa barutte', 'I know a little Kannada'), ['naanu kannaDa swalpa barutte', 'nange kannaDa swalpa bartiini', 'nanna kannaDa swalpa']),
				choose(p('avrige ingliSh baralla', 'They don’t know English'), ['avru ingliSh baralla', 'avrige ingliSh gottu', 'avrige ingliSh alla']),
				fill('nimge eenu ___?', 'beeku', ['beeku', 'barutte', 'gottu'], 'What do you want?'),
				fill('nange doose tumba ___', 'iShTa', ['iShTa', 'beeDa', 'saaku'], 'I really like dosa.'),
				fill('ninge aDige maaDakke ___?', 'barutteyaa', ['barutteyaa', 'bartiiyaa', 'gottaa'], 'Can you cook?', {
					explain: 'Skills “come” to you: barutte; question → barutteyaa (or barutta in fast speech).'
				}),
				build(p('nange gottilla, kShamisi', 'I don’t know, sorry'), ['naanu', 'gottu']),
				build(p('nange innu swalpa kaafi beeku', 'I want a little more coffee'), ['beeDa', 'naanu']),
				transform('Make it negative', p('nange gottu', 'I know'), p('nange gottilla', 'I don’t know'), ['nange gottalla', 'nange gottu illa']),
				transform('Make it negative', p('avange iiju barutte', 'He can swim'), p('avange iiju baralla', 'He can’t swim'), ['avange iiju barutte illa', 'avnu iiju baralla']),
				meaning(p('saaku, saaku!', 'Enough, enough!'), ['More, more!', 'Delicious!', 'I’m full of hunger!']),
				speak(p('nange kannaDa swalpa swalpa barutte', 'I know a little bit of Kannada')),
				speak(p('nimge eenu beeku?', 'What do you want?'))
			]
		}
	],
	drills: ['dative-subjects']
};
