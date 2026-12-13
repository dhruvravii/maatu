import type { Unit } from '#lib/core/types.ts';
import {
	build, choose, dialogue, dictate, ex, fill, h, line, list, listen, match, meaning, p, para, say, speak, table, tip, transform, translate, w, you
} from '#lib/core/authoring.ts';

export const sounds: Unit = {
	id: 'sounds',
	title: 'Spoken Tamil and its sounds',
	subtitle: 'Two Tamils, ழ and ற, long vowels, and your first words',
	sources: [
		{ resource: 'schiffman-ta', where: 'Introduction: diglossia; Ch. 1 phonology' },
		{ resource: 'asher', where: '§3 phonology' }
	],
	notes: [
		h('Two Tamils'),
		para(
			'Tamil has one of the widest gaps in the world between how it’s written and how it’s spoken. A newsreader says {{naan varugiReen}} (“I am coming”); everyone else says {{naan vareen}}. Speak the spoken form — written Tamil in conversation sounds like reciting poetry. You’ll learn to *read* the written form in the Reading course.'
		),
		tip('“Show formal” on any phrase reveals the written equivalent. The Reading course teaches you to read both.'),
		h('Long and short vowels'),
		para('As in our other courses, long vowels are doubled: {{aa}} {{ii}} {{uu}} {{ee}} {{oo}}. Length changes meaning:'),
		ex(p('kal', 'stone'), p('kaal', 'leg'), p('pal', 'tooth'), p('paal', 'milk')),
		h('Sounds to practise'),
		list(
			'**zh** (ழ) — curl your tongue far back and let it hover: {{thamizh}} (Tamil), {{mazha}} (rain), {{pazham}} (fruit).',
			'**L** (ள) — a retroflex l: {{vaaL}} (sword) vs {{vaal}} (tail).',
			'**R** (ற) — a firmer r. Doubled it sounds “ttr”, after n “ndr”: {{nanRi}} (thank you) is said “nandri”.',
			'**T D N** (ட ண) — tongue tip curled back; plain **t d n** are dental.'
		),
		h('Final -ai becomes -a'),
		para('Words written with -ai at the end are pronounced with a short -a or -e in speech: {{kaDai}} (shop) sounds “kaDa”, {{vaazhai}} (banana) “vaazha”.'),
		tip('Tamil script doesn’t mark k vs g or t vs d — speakers know from position. Our romanization writes what you hear (g, d, b) so you pronounce correctly.')
	],
	lessons: [
		{
			id: 'sounds-1',
			title: 'First words',
			vocab: [
				w('vaNakkam', 'hello (respectful greeting)', 'phrase'),
				w('aamaa', 'yes', 'particle'),
				w('illa', 'no; there isn’t', 'particle', { formal: 'illai' }),
				w('sari', 'OK; right', 'particle'),
				w('nanRi', 'thank you', 'phrase'),
				w('konjam', 'a little', 'adv'),
				w('romba', 'very; a lot', 'adv'),
				w('veeNum', 'want; need', 'phrase', { formal: 'veeNDum' }),
				w('veeNDaam', 'don’t want', 'phrase'),
				w('thaNNi', 'water', 'noun', { formal: 'thaNNiir' }),
				w('kaapi', 'coffee', 'noun'),
				w('saappaaDu', 'food; meal', 'noun')
			],
			exercises: [
				meaning(p('vaNakkam', 'hello'), ['thank you', 'yes', 'goodbye']),
				meaning(p('aamaa', 'yes'), ['no', 'OK', 'a little']),
				choose(p('illa', 'no'), ['aamaa', 'sari', 'veeNDaam']),
				listen(p('nanRi', 'thank you'), ['hello', 'sorry', 'water']),
				choose(p('kaapi veeNum', 'I want coffee'), ['kaapi veeNDaam', 'thaNNi veeNum', 'saappaaDu veeNum'], {
					explain: 'veeNum = want/need. The verb-like word comes last: “coffee want”.'
				}),
				choose(p('thaNNi veeNDaam', 'I don’t want water'), ['thaNNi veeNum', 'kaapi veeNDaam', 'thaNNi illa']),
				build(p('konjam thaNNi veeNum', 'I want a little water'), ['romba', 'veeNDaam']),
				match(p('aamaa', 'yes'), p('illa', 'no'), p('sari', 'OK'), p('romba', 'very / a lot'), p('konjam', 'a little')),
				say(p('romba nanRi', 'thank you very much')),
				speak(p('vaNakkam', 'hello')),
				speak(p('konjam kaapi veeNum', 'I want a little coffee')),
				translate(p('saappaaDu veeNDaam', 'I don’t want food', { altEn: ['no food', 'I don’t want a meal'] }))
			]
		},
		{
			id: 'sounds-2',
			title: 'Hearing the difference',
			vocab: [
				w('thamizh', 'Tamil', 'noun'),
				w('mazha', 'rain', 'noun', { formal: 'mazhai' }),
				w('pazham', 'fruit', 'noun'),
				w('paal', 'milk', 'noun'),
				w('kaal', 'leg', 'noun'),
				w('ammaa', 'mother', 'noun'),
				w('appaa', 'father', 'noun'),
				w('akkaa', 'elder sister', 'noun'),
				w('patthu', 'ten', 'num')
			],
			exercises: [
				listen(p('paal', 'milk'), ['tooth'], { explain: 'Long aa: paal (milk) vs pal (tooth).' }),
				listen(p('kaal', 'leg'), ['stone'], { explain: 'kaal (leg) vs kal (stone).' }),
				listen(p('thamizh', 'Tamil'), ['rain', 'fruit']),
				listen(p('mazha', 'rain'), ['Tamil', 'milk']),
				dictate(p('akkaa', 'elder sister'), { explain: 'Doubled kk — hold it.' }),
				dictate(p('ammaa', 'mother')),
				meaning(p('appaa', 'father'), ['mother', 'elder sister', 'ten']),
				speak(p('thamizh', 'Tamil'), { explain: 'zh: tongue curled far back, not touching.' }),
				speak(p('pazham', 'fruit')),
				speak(p('nanRi', 'thank you'), { explain: 'Said “nandri”.' }),
				speak(p('patthu', 'ten')),
				match(p('paal', 'milk'), p('pazham', 'fruit'), p('mazha', 'rain'), p('kaal', 'leg'))
			]
		}
	]
};

export const greetings: Unit = {
	id: 'greetings',
	title: 'Greetings & introductions',
	subtitle: 'No word for “is”, polite niinga, and questions with -aa',
	sources: [
		{ resource: 'schiffman-ta', where: 'Ch. 2, equational sentences' },
		{ resource: 'colloquial-tamil', where: 'Lessons 1–2' }
	],
	notes: [
		h('No “is” for identity'),
		para('Like Kannada, Tamil just puts two things side by side.'),
		ex(p('naan priyaa', 'I am Priya', { lit: 'I Priya' }), p('en peeru priyaa', 'My name is Priya', { lit: 'my name Priya' })),
		h('nii vs niinga'),
		para('{{nii}} is for close friends, children and younger family. {{niinga}} is polite (and plural) — use it with everyone else. Polite verbs end in -iinga, polite commands in -nga.'),
		table(['', 'informal', 'polite'], [['you', 'nii', 'niinga'], ['your', 'un', 'unga'], ['How are you?', 'eppaDi irukka?', 'eppaDi irukkiinga?']], [1, 2]),
		h('Yes/no questions: -aa'),
		para('Add -aa to the end. A final -um becomes -umaa: {{theriyum}} → {{theriyumaa?}}'),
		ex(p('niinga thamizhaa?', 'Are you Tamil?'), p('thamizh theriyumaa?', 'Do you know Tamil?'), p('unga peeru enna?', 'What is your name?')),
		h('Saying goodbye'),
		para('As in Kannada, you don’t leave — you “go and come”: {{pooyiTTu vareen}}. The host replies {{pooyiTTu vaanga}}.')
	],
	dialogue: dialogue(
		'Meeting a neighbour',
		'You’ve moved into a flat in Chennai. An older neighbour greets you on the stairs.',
		line('Neighbour', 'vaNakkam!', 'Hello!'),
		you('vaNakkam, eppaDi irukkiinga?', 'Hello, how are you?', ['vaNakkam, eppaDi irukka?', 'nanRi, eppaDi irukkiinga?']),
		line('Neighbour', 'nallaa irukkeen. unga peeru enna?', 'I’m well. What’s your name?'),
		you('en peeru aleks. unga peeru?', 'My name is Alex. Yours?', ['un peeru aleks.', 'en peeru enna?']),
		line('Neighbour', 'en peeru lakshmi. niinga engeerundhu variinga?', 'I’m Lakshmi. Where are you from?'),
		you('naan lanDanleerundhu vareen.', 'I’m from London.', ['naan lanDan pooReen.', 'niinga lanDanleerundhu variinga.']),
		line('Neighbour', 'thamizh theriyumaa?', 'Do you know Tamil?'),
		you('konjam konjam theriyum.', 'I know a little.', ['romba theriyaadhu illa.', 'aamaa, thamizh.']),
		line('Neighbour', 'romba santhoosham!', 'Very happy (to hear it)!'),
		you('pooyiTTu vareen!', 'Bye! (I’ll go and come)', ['pooyiTTu vaanga!', 'vaNakkam, eppaDi irukkiinga?'])
	),
	lessons: [
		{
			id: 'greetings-1',
			title: 'Hello, how are you?',
			vocab: [
				w('eppaDi irukkiinga?', 'How are you? (polite)', 'phrase', { formal: 'eppaDi irukkiRiirgaL?' }),
				w('eppaDi irukka?', 'How are you? (informal)', 'phrase'),
				w('nallaa irukkeen', 'I’m fine', 'phrase', { formal: 'nalamaaga irukkiReen' }),
				w('niinga?', 'And you? (polite)', 'phrase'),
				w('naan', 'I', 'pron'),
				w('nii', 'you (informal)', 'pron'),
				w('niinga', 'you (polite / plural)', 'pron', { formal: 'niingaL' }),
				w('mannichchiDunga', 'sorry; excuse me', 'phrase'),
				w('paravaalla', 'no problem; it’s OK', 'phrase', { formal: 'paravaayillai' }),
				w('pooyiTTu vareen', 'bye (said by the person leaving)', 'phrase'),
				w('pooyiTTu vaanga', 'bye (to someone leaving, polite)', 'phrase')
			],
			exercises: [
				meaning(p('eppaDi irukkiinga?', 'How are you?'), ['What is your name?', 'Where are you going?', 'Thank you']),
				choose(p('nallaa irukkeen', 'I’m fine'), ['eppaDi irukkiinga?', 'paravaalla', 'mannichchiDunga']),
				choose(p('eppaDi irukkiinga?', 'How are you? (to a shopkeeper)'), ['eppaDi irukka?', 'nallaa irukkeen', 'nii?'], {
					explain: 'A shopkeeper isn’t a close friend — use polite -iinga.'
				}),
				choose(p('eppaDi irukka?', 'How are you? (to your little cousin)'), ['eppaDi irukkiinga?', 'niinga?', 'pooyiTTu vaanga']),
				match(p('mannichchiDunga', 'sorry'), p('paravaalla', 'no problem'), p('pooyiTTu vareen', 'bye (I’m leaving)'), p('nanRi', 'thank you')),
				build(p('nallaa irukkeen, niinga?', 'I’m fine, and you?'), ['nii', 'eppaDi']),
				fill('mannichchiDunga! — ___', 'paravaalla', ['paravaalla', 'nallaa irukkeen', 'vaNakkam'], '“Sorry!” — “No problem.”'),
				say(p('vaNakkam, eppaDi irukkiinga?', 'Hello, how are you? (polite)')),
				translate(p('mannichchiDunga', 'sorry', { altEn: ['excuse me'] })),
				speak(p('nallaa irukkeen, niinga?', 'I’m fine, and you?')),
				speak(p('pooyiTTu vareen', 'Bye! (I’m leaving)'))
			]
		},
		{
			id: 'greetings-2',
			title: 'Names and where you’re from',
			vocab: [
				w('peeru', 'name', 'noun', { formal: 'peyar' }),
				w('en', 'my', 'pron'),
				w('unga', 'your (polite)', 'pron', { formal: 'ungaL' }),
				w('un', 'your (informal)', 'pron'),
				w('enna', 'what', 'question'),
				w('enga', 'where', 'question', { formal: 'engee' }),
				w('engeerundhu', 'from where', 'question', { formal: 'engirundhu' }),
				w('theriyumaa?', 'do you know?', 'phrase'),
				w('santhoosham', 'happiness; pleased', 'noun'),
				w('ungaLa paatthadhula santhoosham', 'Nice to meet you', 'phrase', { lit: 'in seeing you, happiness' })
			],
			exercises: [
				choose(p('unga peeru enna?', 'What is your name? (polite)'), ['en peeru enna?', 'un peeru?', 'niinga engeerundhu variinga?']),
				build(p('en peeru ravi', 'My name is Ravi'), ['unga', 'enna']),
				build(p('unga peeru enna?', 'What is your name?'), ['en', 'enga']),
				meaning(p('niinga engeerundhu variinga?', 'Where are you from?'), ['What is your name?', 'How are you?', 'Where are you going?']),
				fill('___ peeru enna?', 'un', ['un', 'nii', 'naan'], 'What’s your name? (to a child)'),
				say(p('naan ravi', 'I am Ravi'), { explain: 'No “am” — just put the words together.' }),
				transform('Make it a yes/no question', p('niinga thamizh', 'You are Tamil'), p('niinga thamizhaa?', 'Are you Tamil?'), ['niinga enna thamizh?', 'thamizh niinga']),
				transform('Make it a yes/no question', p('thamizh theriyum', 'You know Tamil'), p('thamizh theriyumaa?', 'Do you know Tamil?'), ['thamizh theriyum enna?', 'thamizh theriyaadhu'], {
					explain: 'theriyum → theriyumaa.'
				}),
				listen(p('konjam konjam theriyum', 'I know a little'), ['I don’t know', 'I know a lot', 'Do you know?']),
				speak(p('ungaLa paatthadhula santhoosham', 'Nice to meet you')),
				speak(p('en peeru', 'My name is … (then add your name)'))
			]
		}
	]
};

export const thisThat: Unit = {
	id: 'this-that',
	title: 'This, that, who, whose',
	subtitle: 'idhu/adhu, respect in pronouns, and illa for “is not”',
	sources: [{ resource: 'asher', where: '§1.2 pronouns' }, { resource: 'schiffman-ta', where: 'Ch. 3' }],
	notes: [
		h('Near (i-) and far (a-)'),
		table(
			['', 'near (this)', 'far (that)'],
			[
				['thing', 'idhu', 'adhu'],
				['man', 'ivan', 'avan'],
				['woman', 'iva', 'ava'],
				['respectful / plural', 'ivanga', 'avanga'],
				['here / there', 'inga', 'anga']
			],
			[1, 2]
		),
		para('Use {{avanga}} for anyone older or senior. Spoken Tamil also has a respectful singular {{avaru}} (he, respectfully) with verbs in -aaru: {{appaa varaaru}}, “Dad is coming”.'),
		h('“Is not”: illa'),
		para('Written Tamil distinguishes {{alla}} (is not) from {{illai}} (there isn’t). Spoken Tamil uses {{illa}} for both.'),
		ex(p('idhu en pustagam illa', 'This isn’t my book', { formal: 'idhu en puttagam alla' }), p('avan en aNNan illa, en frenDu', 'He’s not my brother, he’s my friend')),
		h('Whose? Mine!'),
		para('{{yaaru}} = who, {{yaarooDa}} = whose. Mine/yours: {{ennooDadhu}}, {{ungaLooDadhu}}.'),
		ex(p('idhu yaarooDa pai?', 'Whose bag is this?'), p('adhu ennooDadhu', 'That’s mine'))
	],
	dialogue: dialogue(
		'Lost and found',
		'At the office, a colleague holds up a bag.',
		line('Karthik', 'idhu yaarooDa pai?', 'Whose bag is this?'),
		you('adhu ennooDadhu illa.', 'That’s not mine.', ['adhu ennooDadhu alla illa.', 'idhu yaaru?']),
		line('Karthik', 'avanga yaaru? avangaLooDadhaa?', 'Who’s that? Is it theirs?'),
		you('avanga en meeneejar. avangaLooDadhaa irukkum.', 'That’s my manager. It might be theirs.', ['avan en meeneejar.', 'avanga en pai.']),
		line('Karthik', 'sari, keekkuReen.', 'OK, I’ll ask.')
	),
	lessons: [
		{
			id: 'this-that-1',
			title: 'idhu, adhu, inga, anga',
			vocab: [
				w('idhu', 'this (thing)', 'pron'),
				w('adhu', 'that; it', 'pron'),
				w('inga', 'here', 'adv', { formal: 'ingee' }),
				w('anga', 'there', 'adv', { formal: 'angee' }),
				w('pustagam', 'book', 'noun', { formal: 'puttagam' }),
				w('pai', 'bag', 'noun'),
				w('foon', 'phone', 'noun'),
				w('naaRkaali', 'chair', 'noun'),
				w('kadhavu', 'door', 'noun'),
				w('kaar', 'car', 'noun')
			],
			exercises: [
				meaning(p('idhu pustagam', 'This is a book'), ['That is a book', 'Here is a book', 'Is this a book?']),
				choose(p('adhu en kaar', 'That is my car'), ['idhu en kaar', 'adhu unga kaar', 'anga en kaar']),
				build(p('idhu en foon', 'This is my phone'), ['adhu', 'unga']),
				build(p('idhu en foon illa', 'This is not my phone'), ['alla', 'adhu']),
				transform('Make it negative', p('adhu unga pai', 'That is your bag'), p('adhu unga pai illa', 'That is not your bag'), ['adhu illa unga pai', 'adhu unga pai alla illa']),
				fill('idhu enna? — ___ naaRkaali', 'idhu', ['idhu', 'inga', 'enna'], '“What is this?” — “This is a chair.”'),
				match(p('inga', 'here'), p('anga', 'there'), p('idhu', 'this'), p('adhu', 'that')),
				listen(p('kadhavu anga', 'The door is there'), ['The door is here', 'That is a door', 'Is that a door?']),
				say(p('idhu enna?', 'What is this?')),
				translate(p('idhu en pustagam illa', 'This is not my book')),
				speak(p('adhu en pai illa', 'That is not my bag'))
			]
		},
		{
			id: 'this-that-2',
			title: 'Who and whose',
			vocab: [
				w('yaaru', 'who', 'question'),
				w('yaarooDa', 'whose', 'question'),
				w('ivan / avan', 'this man / that man (he)', 'pron'),
				w('iva / ava', 'this woman / that woman (she)', 'pron', { formal: 'ivaL / avaL' }),
				w('ivanga / avanga', 'this / that person (respectful); they', 'pron', { formal: 'ivargaL / avargaL' }),
				w('ennooDadhu', 'mine', 'pron'),
				w('frenDu', 'friend', 'noun', { formal: 'naNban' }),
				w('aNNan', 'elder brother', 'noun'),
				w('thangachchi', 'younger sister', 'noun', { formal: 'thangai' }),
				w('thambi', 'younger brother', 'noun')
			],
			exercises: [
				meaning(p('avanga yaaru?', 'Who is that (person)?'), ['Where are they?', 'Whose is that?', 'What is that?']),
				choose(p('avanga en appaa', 'That is my father'), ['avan en appaa', 'ava en appaa', 'adhu en appaa'], {
					explain: 'For a parent use respectful avanga (or avaru).'
				}),
				choose(p('iva en thangachchi', 'This is my younger sister'), ['ivan en thangachchi', 'ivanga en thambi', 'iva en thambi']),
				build(p('idhu yaarooDa pai?', 'Whose bag is this?'), ['yaaru', 'en']),
				fill('idhu ___ pustagam?', 'yaarooDa', ['yaarooDa', 'yaaru', 'enna'], 'Whose book is this?'),
				fill('adhu ___, ungaLooDadhu illa', 'ennooDadhu', ['ennooDadhu', 'en', 'naan'], 'That’s mine, not yours.'),
				transform('Make it negative', p('avan en aNNan', 'He is my elder brother'), p('avan en aNNan illa', 'He is not my elder brother'), ['avan illa aNNan', 'avan en aNNan maaTTaan']),
				match(p('aNNan', 'elder brother'), p('thambi', 'younger brother'), p('akkaa', 'elder sister'), p('thangachchi', 'younger sister')),
				say(p('avanga yaaru?', 'Who is that?')),
				translate(p('ivan en frenDu', 'This is my friend', { altEn: ['he is my friend', 'this guy is my friend'] })),
				speak(p('idhu yaarooDa foon?', 'Whose phone is this?'))
			]
		}
	]
};

export const beingHaving: Unit = {
	id: 'being-having',
	title: 'Being, having, where things are',
	subtitle: 'irukku / illa, irukkeen, and “I have” with kiTTa and -kku',
	sources: [{ resource: 'schiffman-ta', where: 'Ch. 4, existential irukku' }, { resource: 'asher', where: '§1.2.1.2 possession' }],
	notes: [
		h('iru: be (somewhere), exist'),
		table(
			['person', 'spoken', 'written'],
			[
				['naan', 'irukkeen', 'irukkiReen'],
				['nii', 'irukka', 'irukkiRaay'],
				['avan', 'irukkaan', 'irukkiRaan'],
				['ava', 'irukkaa', 'irukkiRaaL'],
				['adhu', 'irukku', 'irukkiRadhu'],
				['naanga', 'irukkoom', 'irukkiRoom'],
				['niinga', 'irukkiinga', 'irukkiRiirgaL'],
				['avanga', 'irukkaanga', 'irukkiRaargaL']
			],
			[1, 2]
		),
		ex(p('naan viiTla irukkeen', 'I’m at home'), p('appaa aafiisla irukkaaru', 'Dad is at the office (respectful)'), p('kaapi irukku', 'There’s coffee')),
		h('illa: there isn’t'),
		para('The negative of every one of these is {{illa}}, with no person ending: {{naan viiTla illa}} — “I’m not at home”.'),
		h('Having'),
		para('Things you have are “with me”: {{enkiTTa}} + irukku. People are “to me”: {{enakku}} + iru.'),
		ex(
			p('enkiTTa kaar irukku', 'I have a car', { lit: 'with-me car is' }),
			p('enkiTTa kaasu illa', 'I don’t have money'),
			p('enakku oru thambi irukkaan', 'I have a younger brother'),
			p('ungaLukku kuzhandhainga irukkaangaLaa?', 'Do you have children?')
		)
	],
	dialogue: dialogue(
		'Is Dad home?',
		'You phone a friend’s house; their sister answers.',
		line('Sister', 'haloo?', 'Hello?'),
		you('vaNakkam. vigneesh irukkaanaa?', 'Hello. Is Vignesh there?', ['vigneesh irukkaan.', 'vigneesh illaa?']),
		line('Sister', 'illa, avan viiTla illa. aafiisla irukkaan.', 'No, he isn’t home. He’s at the office.'),
		you('sari. unga appaa irukkaaraa?', 'OK. Is your father there?', ['unga appaa illaa?', 'unga appaa irukkaanaa?']),
		line('Sister', 'irukkaaru, oru nimisham.', 'He is, one minute.')
	),
	lessons: [
		{
			id: 'being-having-1',
			title: 'Where is it?',
			vocab: [
				w('irukkeen', 'I am (somewhere)', 'verb', { formal: 'irukkiReen' }),
				w('irukku', 'it is / there is', 'verb', { formal: 'irukkiRadhu' }),
				w('viiDu', 'house; home', 'noun'),
				w('viiTla', 'at home', 'phrase', { formal: 'viiTTil' }),
				w('aafiisla', 'at the office', 'phrase'),
				w('pakkatthula', 'nearby', 'adv'),
				w('duuram', 'far', 'adv'),
				w('baathruum enga irukku?', 'Where is the toilet?', 'phrase'),
				w('moor', 'buttermilk', 'noun'),
				w('thayir', 'curd / yoghurt', 'noun')
			],
			exercises: [
				choose(p('naan viiTla irukkeen', 'I am at home'), ['naan viiDu', 'naan viiTla irukku', 'naan viiTla illa']),
				fill('avan aafiisla ___', 'irukkaan', ['irukkaan', 'irukkeen', 'irukku'], 'He is at the office.'),
				fill('naanga chennaila ___', 'irukkoom', ['irukkoom', 'irukkaanga', 'irukkeen'], 'We are in Chennai.'),
				fill('kaapi ___?', 'irukkaa', ['irukkaa', 'irukkiingaLaa', 'illa'], 'Is there coffee?', { explain: 'irukku → irukkaa? in a question.' }),
				transform('Make it negative', p('naan viiTla irukkeen', 'I am at home'), p('naan viiTla illa', 'I am not at home'), ['naan viiTla illeen', 'naan viiTla irukkala']),
				transform('Make it negative', p('paal irukku', 'There is milk'), p('paal illa', 'There is no milk'), ['paal irukku illa', 'paal alla']),
				build(p('baathruum enga irukku?', 'Where is the toilet?'), ['illa', 'yaaru']),
				listen(p('kaDai pakkatthula irukku', 'The shop is nearby'), ['The shop is far', 'There is no shop', 'Where is the shop?']),
				say(p('appaa viiTla illa', 'Dad isn’t at home')),
				speak(p('naan aafiisla irukkeen', 'I’m at the office')),
				speak(p('baathruum enga irukku?', 'Where is the toilet?'))
			]
		},
		{
			id: 'being-having-2',
			title: 'I have…',
			vocab: [
				w('enkiTTa', 'with me; I have (things)', 'phrase', { formal: 'enniDam' }),
				w('kaasu', 'money', 'noun'),
				w('enakku', 'to me', 'pron'),
				w('ungaLukku', 'to you (polite)', 'pron'),
				w('oru', 'one; a', 'num'),
				w('reNDu', 'two', 'num', { formal: 'iraNDu' }),
				w('kuzhandhainga', 'children', 'noun', { formal: 'kuzhandhaigaL' }),
				w('paiyan', 'son; boy', 'noun'),
				w('poNNu', 'daughter; girl', 'noun', { formal: 'peN' }),
				w('neeram', 'time', 'noun')
			],
			exercises: [
				choose(p('enkiTTa kaar irukku', 'I have a car'), ['naan kaar irukku', 'enakku kaar irukkeen', 'en kaar illa']),
				choose(p('enakku oru thambi irukkaan', 'I have a younger brother'), ['enkiTTa oru thambi irukku', 'naan oru thambi', 'enakku oru thambi irukku'], {
					explain: 'Relatives: dative enakku + iru agreeing with the person (irukkaan, he).'
				}),
				build(p('enkiTTa kaasu illa', 'I don’t have money'), ['enakku', 'alla']),
				build(p('enakku reNDu kuzhandhainga irukkaanga', 'I have two children'), ['oru', 'irukku']),
				fill('ungaLukku kuzhandhainga ___?', 'irukkaangaLaa', ['irukkaangaLaa', 'irukkaa', 'illa'], 'Do you have children?'),
				fill('enakku oru ___ irukkaa', 'poNNu', ['poNNu', 'paiyan', 'thambi'], 'I have a daughter.', { explain: 'irukkaa (she is) agrees with a girl.' }),
				transform('Make it negative', p('enkiTTa foon irukku', 'I have a phone'), p('enkiTTa foon illa', 'I don’t have a phone'), ['enkiTTa foon alla', 'enkiTTa illa foon']),
				meaning(p('enakku neeram illa', 'I don’t have time'), ['I have time', 'There is no clock', 'It isn’t time']),
				say(p('ungakiTTa chillaRai irukkaa?', 'Do you have change?')),
				speak(p('enakku oru aNNan irukkaan', 'I have an elder brother')),
				speak(p('enkiTTa kaasu illa', 'I don’t have money'))
			]
		}
	]
};

export const shopping: Unit = {
	id: 'shopping',
	title: 'Numbers, money & shopping',
	subtitle: 'Counting, evLoo? “how much?”, and polite -nga requests',
	sources: [{ resource: 'colloquial-tamil', where: 'Numbers and shopping' }],
	notes: [
		h('1 to 10 (spoken)'),
		table(
			['', '', ''],
			[
				['1 oNNu', '2 reNDu', '3 muuNu'],
				['4 naalu', '5 anju', '6 aaRu'],
				['7 eezhu', '8 eTTu', '9 ombadhu'],
				['10 patthu', '20 irubadhu', '100 nuuRu']
			],
			[0, 1, 2]
		),
		para('Written Tamil spells several differently ({{onRu}}, {{iraNDu}}, {{muunRu}}, {{naan_gu}}, {{aindhu}}) — you’ll see these in the Reading course. Before a noun, “one” is {{oru}}: {{oru kaapi}}.'),
		para('Tens + units: {{irubatthi oNNu}} (21), {{muppatthi anju}} (35). The Numbers drill gives unlimited practice.'),
		h('How much?'),
		ex(p('idhu evLoo?', 'How much is this?'), p('kiloo evLoo?', 'How much per kilo?'), p('mottham evLoo aachchu?', 'How much did it come to in total?')),
		h('Polite requests: -nga'),
		para('Commands become polite with -nga: {{kuDu}} → {{kuDunga}} (please give), {{paNNu}} → {{paNNunga}}. Add {{konjam}} to soften.'),
		ex(p('oru kaapi kuDunga', 'One coffee, please'), p('konjam kammi paNNunga', 'Please reduce it a bit'))
	],
	dialogue: dialogue(
		'At the vegetable market',
		'Koyambedu market. You need tomatoes and onions.',
		line('Vendor', 'enna veeNum, saar?', 'What do you need, sir?'),
		you('reNDu kiloo thakkaaLi kuDunga.', 'Give me two kilos of tomatoes, please.', ['reNDu kiloo thakkaaLi veeNDaam.', 'reNDu thakkaaLi evLoo?']),
		line('Vendor', 'sari. veeRa enna?', 'OK. What else?'),
		you('vengaayam kiloo evLoo?', 'How much is onion per kilo?', ['vengaayam evLoo aachchu?', 'vengaayam kiloo kuDunga?']),
		line('Vendor', 'naappadhu ruubaa.', 'Forty rupees.'),
		you('romba jaasthi. konjam kammi paNNunga.', 'Too much. Reduce it a bit.', ['romba kammi. konjam jaasthi paNNunga.', 'sari, naappadhu veeNDaam.']),
		line('Vendor', 'sari, muppatthi anju kuDunga.', 'OK, give thirty-five.'),
		you('oru kiloo kuDunga. mottham evLoo?', 'Give one kilo. How much altogether?', ['oru kiloo veeNum. evLoo?', 'reNDu kiloo evLoo aachchu?'])
	),
	lessons: [
		{
			id: 'shopping-1',
			title: 'Numbers 1–20',
			vocab: [
				w('oNNu', 'one', 'num', { formal: 'onRu' }),
				w('muuNu', 'three', 'num', { formal: 'muunRu' }),
				w('naalu', 'four', 'num', { formal: 'naan_gu' }),
				w('anju', 'five', 'num', { formal: 'aindhu' }),
				w('aaRu', 'six', 'num'),
				w('eezhu', 'seven', 'num'),
				w('eTTu', 'eight', 'num'),
				w('ombadhu', 'nine', 'num', { formal: 'onbadhu' }),
				w('irubadhu', 'twenty', 'num'),
				w('nuuRu', 'hundred', 'num')
			],
			exercises: [
				match(p('oNNu', '1'), p('reNDu', '2'), p('muuNu', '3'), p('naalu', '4'), p('anju', '5')),
				match(p('aaRu', '6'), p('eezhu', '7'), p('eTTu', '8'), p('ombadhu', '9'), p('patthu', '10')),
				listen(p('eezhu', '7'), ['6', '8', '2']),
				listen(p('eTTu', '8'), ['9', '6', '3']),
				listen(p('panneNDu', '12'), ['11', '20', '2']),
				listen(p('padhinanju', '15'), ['50', '5', '16']),
				say(p('anju', '5')),
				say(p('padhinoNNu', '11')),
				say(p('irubadhu', '20')),
				dictate(p('ombadhu', '9')),
				speak(p('oNNu, reNDu, muuNu, naalu, anju', '1, 2, 3, 4, 5')),
				speak(p('aaRu, eezhu, eTTu, ombadhu, patthu', '6, 7, 8, 9, 10'))
			]
		},
		{
			id: 'shopping-2',
			title: 'How much is it?',
			vocab: [
				w('evLoo?', 'how much? how many?', 'question', { formal: 'evvaLavu?' }),
				w('ruubaa', 'rupee(s)', 'noun', { formal: 'ruubaay' }),
				w('kuDunga', 'please give', 'verb', { formal: 'koDungaL' }),
				w('kammi', 'less', 'adj'),
				w('jaasthi', 'more; too much', 'adj'),
				w('kammi paNNunga', 'please reduce (the price)', 'phrase'),
				w('kiloo', 'kilo', 'noun'),
				w('kaaykaRi', 'vegetables', 'noun'),
				w('chillaRai', 'change (coins)', 'noun'),
				w('poodhum', 'enough', 'phrase'),
				w('mottham', 'total', 'noun')
			],
			exercises: [
				meaning(p('idhu evLoo?', 'How much is this?'), ['What is this?', 'Is this enough?', 'Give this']),
				choose(p('oru kaapi kuDunga', 'One coffee, please'), ['oru kaapi veeNDaam', 'oru kaapi evLoo?', 'reNDu kaapi kuDunga']),
				build(p('konjam kammi paNNunga', 'Please reduce it a bit'), ['jaasthi', 'kuDunga']),
				build(p('reNDu kiloo kaaykaRi kuDunga', 'Give two kilos of vegetables'), ['oru', 'evLoo']),
				fill('romba ___! kammi paNNunga', 'jaasthi', ['jaasthi', 'kammi', 'poodhum'], 'Too much! Reduce it.'),
				fill('oru kiloo ___ evLoo?', 'pazham', ['pazham', 'kuDunga', 'kammi'], 'How much is a kilo of fruit?'),
				listen(p('ambadhu ruubaa', '50 rupees'), ['15 rupees', '5 rupees', '500 rupees']),
				listen(p('muppadhu ruubaa', '30 rupees'), ['13 rupees', '3 rupees', '40 rupees']),
				meaning(p('poodhum', 'enough'), ['more', 'less', 'how much?']),
				say(p('mottham evLoo?', 'How much altogether?')),
				speak(p('idhu evLoo?', 'How much is this?')),
				speak(p('romba jaasthi, konjam kammi paNNunga', 'Too much, reduce it a little'))
			]
		}
	],
	drills: ['numbers']
};
