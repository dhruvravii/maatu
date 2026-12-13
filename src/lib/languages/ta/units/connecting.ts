import type { Unit } from '#lib/core/types.ts';
import {
	build, choose, dialogue, ex, fill, h, line, list, listen, match, meaning, p, para, say, speak, table, tip, transform, translate, w, you
} from '#lib/core/authoring.ts';

export const requests: Unit = {
	id: 'requests',
	title: 'Requests, must, may, can',
	subtitle: 'Polite -nga, “let’s” -laam, -Num, veeNDaam, and ennaala muDiyum',
	sources: [{ resource: 'schiffman-ta', where: 'Ch. 8, modals and imperatives' }, { resource: 'asher', where: '§1.1.3; §2.1.3.4' }],
	notes: [
		h('Commands'),
		table(
			['verb', 'informal', 'polite'],
			[
				['come', 'vaa', 'vaanga'],
				['go', 'poo', 'poonga'],
				['sit', 'uTkaaru', 'uTkaarunga'],
				['say', 'sollu', 'sollunga'],
				['give', 'kuDu', 'kuDunga'],
				['wait', 'kaatthiru', 'kaatthirunga']
			],
			[1, 2]
		),
		para('Polite = command + **-nga**. Negative commands: {{varaadha}} (don’t come, informal), {{varaadhiinga}} (polite).'),
		h('Modals (same for every person)'),
		table(
			['meaning', 'form', 'example'],
			[
				['must, have to', 'infinitive + Num', 'naan poogaNum — I have to go'],
				['needn’t, don’t', 'infinitive + veeNDaam', 'niinga vara veeNDaam — you needn’t come'],
				['may; let’s', 'infinitive + laam', 'niinga uTkaaralaam — you may sit; poolaam — let’s go'],
				['can / can’t', 'infinitive + muDiyum / muDiyaadhu', 'ennaala vara muDiyaadhu — I can’t come']
			],
			[]
		),
		para('“Can” takes the **by me** form: {{ennaala}}, {{unnaala}}, {{ungaLaala}}, {{avanaala}} — “by me, coming isn’t possible”.'),
		h('Asking a favour'),
		ex(p('konjam udhavi paNRiingaLaa?', 'Could you help a little?'), p('konjam medhuvaa peesunga', 'Please speak a bit slowly'), p('thirumbi sollunga', 'Please say it again'))
	],
	dialogue: dialogue(
		'Rescheduling',
		'A friend wants to meet today.',
		line('Kavya', 'innikku saayangaalam paakkalaamaa?', 'Shall we meet this evening?'),
		you('mannichchiDu, innikku ennaala vara muDiyaadhu. veela irukku.', 'Sorry, I can’t come today. I have work.', ['mannichchiDu, innikku naan vara muDiyum.', 'mannichchiDu, innikku varalaam.']),
		line('Kavya', 'naaLaikku muDiyumaa?', 'Is tomorrow possible?'),
		you('naaLaikku muDiyum. aaRu maNikku paakkalaam.', 'Tomorrow works. Let’s meet at six.', ['naaLaikku muDiyaadhu. aaRu maNikku.', 'naaLaikku veeNum. aaRu maNi.']),
		line('Kavya', 'sari. naan siikkiram kiLambaNum, anju maNikku vareen.', 'OK. I have to leave early, I’ll come at five.')
	),
	lessons: [
		{
			id: 'requests-1',
			title: 'Come, sit, say it again',
			vocab: [
				w('vaanga', 'please come', 'verb', { formal: 'vaarungaL' }),
				w('uTkaarunga', 'please sit', 'verb'),
				w('sollunga', 'please say / tell', 'verb'),
				w('kaatthirunga', 'please wait', 'verb'),
				w('siikkiram', 'quickly; early', 'adv'),
				w('medhuvaa', 'slowly', 'adv'),
				w('thirumbi sollunga', 'please say it again', 'phrase'),
				w('udhavi', 'help', 'noun'),
				w('varaadhiinga', 'please don’t come', 'verb'),
				w('kavalappaDaadhiinga', 'don’t worry (polite)', 'phrase')
			],
			exercises: [
				choose(p('vaanga, uTkaarunga', 'Please come in and sit'), ['vaa, uTkaaru', 'vaanga, uTkaaru', 'vandheen, uTkaandheen']),
				choose(p('siikkiram vaa!', 'Come quickly! (to a friend)'), ['siikkiram vaanga!', 'siikkiram vandheen!', 'siikkiram vareen!']),
				choose(p('konjam kaatthirunga', 'Please wait a little'), ['konjam kaatthiru', 'konjam kaatthirukkeen', 'konjam kaatthirundheen']),
				transform('Make it polite', p('inga vaa', 'Come here'), p('inga vaanga', 'Please come here'), ['inga vaangaa', 'inga vareen']),
				transform('Make it polite', p('enakku sollu', 'Tell me'), p('enakku sollunga', 'Please tell me'), ['enakku sonneen', 'enakku solliinga illa']),
				transform('Make it “don’t” (polite)', p('anga poonga', 'Go there'), p('anga poogaadhiinga', 'Please don’t go there'), ['anga pooga maaTTeen', 'anga poogala']),
				build(p('konjam medhuvaa peesunga', 'Please speak slowly'), ['siikkiram', 'peesu']),
				build(p('konjam udhavi paNRiingaLaa?', 'Could you help a little?'), ['paNNunga', 'veeNDaam']),
				match(p('vaanga', 'please come'), p('uTkaarunga', 'please sit'), p('sollunga', 'please tell'), p('kaatthirunga', 'please wait')),
				listen(p('uTkaarunga', 'Please sit'), ['Please stand', 'Please eat', 'Please wait']),
				speak(p('konjam medhuvaa peesunga', 'Please speak slowly')),
				speak(p('thirumbi sollunga', 'Please say it again'))
			]
		},
		{
			id: 'requests-2',
			title: 'Must, may, can',
			vocab: [
				w('poogaNum', 'have to go', 'verb', { formal: 'pooga veeNDum' }),
				w('kiLambaNum', 'have to leave', 'verb'),
				w('poolaam', 'let’s go; (you) may go', 'verb'),
				w('vara veeNDaam', 'needn’t come', 'phrase'),
				w('ennaala', 'by me (with “can”)', 'pron'),
				w('muDiyum', 'possible; can', 'verb'),
				w('muDiyaadhu', 'not possible; can’t', 'verb'),
				w('niRaiya', 'a lot', 'adv')
			],
			exercises: [
				choose(p('naan ippoo poogaNum', 'I have to go now'), ['naan ippoo pooReen', 'naan ippoo poolaam', 'naan ippoo pooga veeNDaam']),
				choose(p('niinga inga uTkaaralaam', 'You may sit here'), ['niinga inga uTkaaraNum', 'niinga inga uTkaara veeNDaam', 'niinga inga uTkaarunga illa']),
				choose(p('ennaala naaLaikku vara muDiyaadhu', 'I can’t come tomorrow'), ['naan naaLaikku vara muDiyaadhu illa', 'ennaala naaLaikku vara maaTTeen', 'enakku naaLaikku varala'], {
					explain: '“Can’t” in Tamil: ennaala (by me) + infinitive + muDiyaadhu.'
				}),
				fill('naanga eezhu maNikku ___', 'kiLambaNum', ['kiLambaNum', 'kiLambalaam', 'kiLambala'], 'We have to leave at seven.'),
				fill('niinga niRaiya thaNNi ___', 'kuDikkaNum', ['kuDikkaNum', 'kuDikkalaam', 'kuDikkala'], 'You must drink lots of water.'),
				fill('niinga ___, naan paNReen', 'vara veeNDaam', ['vara veeNDaam', 'varaNum', 'varala'], 'You needn’t come, I’ll do it.'),
				fill('ungaLaala thamizh paDikka ___?', 'muDiyumaa', ['muDiyumaa', 'veeNumaa', 'theriyumaa'], 'Can you read Tamil?'),
				transform('Make it negative', p('ennaala vara muDiyum', 'I can come'), p('ennaala vara muDiyaadhu', 'I can’t come'), ['ennaala varala', 'ennaala vara maaTTeen']),
				build(p('poolaam, neeram aachchu', 'Let’s go, it’s time'), ['poogaNum', 'illa']),
				meaning(p('innikku aafiiSukku pooga veeNDaam', 'You don’t have to go to the office today'), ['You must go to the office today', 'You may go to the office today', 'You went to the office today']),
				speak(p('mannichchiDunga, naan ippoo poogaNum', 'Sorry, I have to go now')),
				speak(p('ennaala naaLaikku vara muDiyum', 'I can come tomorrow'))
			]
		}
	],
	drills: ['modals']
};

export const joining: Unit = {
	id: 'joining',
	title: 'Joining ideas',
	subtitle: '“-u and then”, if (-aa), but, because, quoting with -nnu, and “the film I saw”',
	sources: [{ resource: 'asher', where: '§1.1.2 subordinate clauses' }, { resource: 'schiffman-ta', where: 'Ch. 10–11' }],
	notes: [
		h('Chaining with the participle'),
		para('As in Kannada, every action but the last goes into the participle (“having done”). The last verb carries the tense.'),
		table(['verb', 'participle'], [['saapDu', 'saapTTu'], ['poo', 'pooyi'], ['vaa', 'vandhu'], ['paNNu', 'paNNi'], ['vaangu', 'vaangi']], [0, 1]),
		ex(
			p('saapTTu vareen', 'I’ll eat and come'),
			p('viiTTukku pooyi thuunguveen', 'I’ll go home and sleep'),
			p('kaDaikku pooyi paal vaangiTTu vaa', 'Go to the shop and buy milk and come back')
		),
		h('If: past stem + -aa'),
		ex(p('mazha vandhaa naan vara maaTTeen', 'If it rains, I won’t come'), p('neeram irundhaa vareen', 'If I have time, I’ll come')),
		h('Connectors'),
		table(['Tamil', 'meaning'], [['aanaa', 'but'], ['appuRam', 'then; later'], ['eennaa', 'because'], ['adhanaala', 'so; that’s why'], ['-um', 'also: naanum, “me too”']], [0]),
		h('Quoting: -nnu'),
		para('Put the original words, then -nnu (“thus”), then the verb of saying.'),
		ex(
			p('avanga naaLaikku varuvaangannu sonnaanga', 'They said they’d come tomorrow', { lit: '“they tomorrow will-come”-thus they-said' }),
			p('idhukku thamizhla enna solluvaanga?', 'What do you call this in Tamil?')
		),
		h('Relative clauses'),
		para('The clause comes *before* the noun, ending in past stem + -a: {{naan paattha paDam}}, “the film I saw”. Past stem + -adhu makes “what…”: {{niinga sonnadhu}}, “what you said”.'),
		ex(p('neetthu vandha paiyan', 'the boy who came yesterday'), p('niinga sonnadhu puriyudhu', 'I understand what you said'))
	],
	dialogue: dialogue(
		'Planning a trip',
		'Friends plan a Saturday trip to Pondicherry.',
		line('Prakash', 'sanikkizhamai paanDikku poolaamaa?', 'Shall we go to Pondicherry on Saturday?'),
		you('nallaa irukku! aanaa mazha vandhaa?', 'Sounds good! But what if it rains?', ['nallaa irukku! appuRam mazha varudhu.', 'nallaa illa! eennaa mazha.']),
		line('Prakash', 'mazha vandhaalum poolaam. kaalaila anju maNikku kiLambalaam.', 'Even if it rains let’s go. Let’s leave at five in the morning.'),
		you('sari. naan Tifan senju eDutthuTTu vareen.', 'OK. I’ll make breakfast and bring it.', ['sari. naan Tifan senjeen eDutthuTTu vareen.', 'sari. Tifan senju saapDuReen.']),
		line('Prakash', 'suuppar. riyaavum varuvaannu sonnaa.', 'Super. Riya said she’d come too.'),
		you('naanum en thambiya kuuTTiTTu vareen.', 'I’ll bring my younger brother too.', ['naan en thambi varaan.', 'naanum en thambikku vareen.'])
	),
	lessons: [
		{
			id: 'joining-1',
			title: 'And then…, if…',
			vocab: [
				w('saapTTu', 'having eaten (and)', 'verb', { formal: 'saappiTTu' }),
				w('pooyi', 'having gone (and)', 'verb', { formal: 'pooy' }),
				w('vandhu', 'having come (and)', 'verb'),
				w('vaangiTTu vaa', 'buy and bring', 'phrase'),
				w('appuRam', 'then; later', 'adv'),
				w('vandhaa', 'if (someone) comes', 'verb'),
				w('irundhaa', 'if there is', 'verb'),
				w('aanaa', 'but', 'particle'),
				w('eennaa', 'because', 'particle'),
				w('adhanaala', 'so; that’s why', 'particle')
			],
			exercises: [
				choose(p('saapTTu vareen', 'I’ll eat and come'), ['saapDuReen vareen', 'saapTeen vareen', 'saapTTu vandheen']),
				choose(p('mazha vandhaa naan vara maaTTeen', 'If it rains, I won’t come'), ['mazha vandhuchchu naan vara maaTTeen', 'mazha varudhu naan vara maaTTeen', 'mazha vandhaalum naan varuveen']),
				fill('neeram ___ vareen', 'irundhaa', ['irundhaa', 'irukku', 'irundhaalum'], 'If I have time, I’ll come.'),
				fill('enakku thamizh konjam theriyum, ___ nallaa theriyaadhu', 'aanaa', ['aanaa', 'adhanaala', 'eennaa'], 'I know a little Tamil, but not well.'),
				fill('naan vara maaTTeen, ___ enakku kaaychchal', 'eennaa', ['eennaa', 'aanaa', 'adhanaala'], 'I won’t come, because I have a fever.'),
				transform('Join into one sentence', p('naan viiTTukku pooReen. naan thuunguReen.', 'I’ll go home. I’ll sleep.'), p('naan viiTTukku pooyi thuunguReen', 'I’ll go home and sleep'), ['naan viiTTukku pooReen thuunguReen', 'naan viiTTukku pooneen thuunguReen'], {
					explain: 'Every verb but the last becomes a participle: poo → pooyi.'
				}),
				build(p('kaDaikku pooyi paal vaangiTTu vaa', 'Go to the shop and bring milk'), ['poo', 'vaangu']),
				build(p('appuRam foon paNReen', 'I’ll call later'), ['ippoo', 'paNNu']),
				meaning(p('mazha varudhu, adhanaala naan pooga maaTTeen', 'It’s raining, so I won’t go'), ['It’s raining but I’ll go', 'If it rains I’ll go', 'I went because it rained']),
				speak(p('saapTTu vareen', 'I’ll eat and come')),
				speak(p('neeram irundhaa vareen', 'If I have time, I’ll come'))
			]
		},
		{
			id: 'joining-2',
			title: 'Said that…, the one who…',
			vocab: [
				w('-nnu', '(quotation marker)', 'particle', { n: '-ன்னு' }),
				w('solluvaanga', '(people) say; call', 'verb'),
				w('sonnadhu', 'what (someone) said', 'noun'),
				w('paattha', '(which was) seen', 'verb'),
				w('vandha', '(who) came', 'verb'),
				w('paDam', 'film; picture', 'noun'),
				w('naanum', 'me too; I also', 'pron'),
				w('puriyudhu', 'I understand', 'verb')
			],
			exercises: [
				choose(p('naan neetthu paattha paDam', 'the film I saw yesterday'), ['naan neetthu paakkuReen paDam', 'paDam naan neetthu paattha', 'naan neetthu paattheen paDam']),
				choose(p('idhukku thamizhla enna solluvaanga?', 'What do you call this in Tamil?'), ['idhu thamizhla enna?', 'idhukku thamizh enna sonnaanga?', 'idhukku thamizhla yaaru solluvaanga?']),
				fill('neetthu ___ paiyan en thambi', 'vandha', ['vandha', 'varaan', 'vandhu'], 'The boy who came yesterday is my younger brother.'),
				fill('niinga ___ puriyudhu', 'sonnadhu', ['sonnadhu', 'sonna', 'solRiinga'], 'I understand what you said.'),
				transform('Report it with -nnu', p('naan vareen', '“I’m coming.”'), p('naan vareennu sollunga', 'Tell them I’m coming'), ['naan vareen sollunga nnu', 'naan vandheennu sollunga']),
				transform('Add “too”', p('naan vareen', 'I’m coming'), p('naanum vareen', 'I’m coming too'), ['naan vareenum', 'naan kuuDa illa vareen'], {
					explain: 'Add -um: naan → naanum.'
				}),
				build(p('avanga naaLaikku varuvaangannu sonnaanga', 'They said they’d come tomorrow'), ['sollunga', 'vandhaanga']),
				build(p('niinga sonnadhu enakku puriyala', 'I didn’t understand what you said'), ['sonna', 'naan']),
				translate(p('thamizh peesuRadhu sulabham', 'Speaking Tamil is easy')),
				speak(p('idhukku thamizhla enna solluvaanga?', 'What do you call this in Tamil?')),
				speak(p('niinga sonnadhu puriyudhu', 'I understand what you said'))
			]
		}
	]
};

export const realLife: Unit = {
	id: 'real-life',
	title: 'Real conversations',
	subtitle: 'Restaurant, pharmacy, phone, home — everything together',
	sources: [{ resource: 'colloquial-tamil', where: 'Situational dialogues' }],
	notes: [
		h('Putting it together'),
		para('No new grammar: each lesson is a set of situations where you play your part out loud. Try to answer before looking at the options.'),
		list('**Restaurant**: ordering, “parcel”, the bill.', '**Pharmacy / doctor**: symptoms with dative subjects.', '**Phone**: who’s speaking, call later.', '**At home**: landlord, cook, neighbours.'),
		tip('Tamil speakers mix in English freely (bill, parcel, current, signal). Do the same — keep the grammar Tamil.')
	],
	dialogue: dialogue(
		'At a restaurant',
		'A busy “mess” at lunchtime.',
		line('Waiter', 'enna veeNum?', 'What would you like?'),
		you('oru masaalaa dhoosa, reNDu iTli, oru kaapi.', 'One masala dosa, two idlis, one coffee.', ['oru masaalaa dhoosa veeNDaam.', 'oru masaalaa dhoosa evLoo?']),
		line('Waiter', 'inga saapDuRiingaLaa, paarsalaa?', 'Eating here or parcel?'),
		you('inga saapDuReen.', 'I’ll eat here.', ['inga saapTeen.', 'paarsal saapDuReen.']),
		line('Waiter', 'nuutthi irubadhu ruubaa.', '120 rupees.'),
		you('jiipee paNNalaamaa?', 'Can I pay by GPay?', ['jiipee paNNaNum?', 'jiipee paNNineen?'])
	),
	lessons: [
		{
			id: 'real-life-1',
			title: 'Restaurant and pharmacy',
			vocab: [
				w('masaalaa dhoosa', 'masala dosa', 'noun'),
				w('iTli', 'idli', 'noun'),
				w('paarsal', 'takeaway', 'noun'),
				w('bil kuDunga', 'the bill, please', 'phrase'),
				w('kaaram', 'spicy heat', 'noun'),
				w('kaaychchal', 'fever', 'noun'),
				w('irumal', 'cough', 'noun'),
				w('vayiRu valikkudhu', 'stomach hurts', 'phrase'),
				w('maatthirai', 'tablet', 'noun'),
				w('naaLaa', 'for … days', 'phrase')
			],
			exercises: [
				dialogue(
					'Ordering lunch',
					'A sit-down restaurant.',
					line('Waiter', 'enna saapDuRiinga?', 'What will you have?'),
					you('oru miils kuDunga. kaaram konjam kammiyaa.', 'A meals, please. A bit less spicy.', ['oru miils veeNDaam. kaaram jaasthi.', 'oru miils evLoo? kaaram.']),
					line('Waiter', 'kuDikka enna?', 'Anything to drink?'),
					you('oru baaTTil thaNNi.', 'A bottle of water.', ['thaNNi veeNDaam.', 'oru baaTTil thaNNi kuDichcheen.']),
					line('Waiter', 'sari.', 'OK.'),
					you('bil kuDunga.', 'The bill, please.', ['bil vaangunga.', 'bil evLoo aagum kuDunga?'])
				),
				dialogue(
					'At the pharmacy',
					'You’ve had a cold for a few days.',
					line('Pharmacist', 'enna aachchu?', 'What happened?'),
					you('enakku reNDu naaLaa kaaychchal, irumal.', 'I’ve had fever and a cough for two days.', ['naan reNDu naaL kaaychchal irukkeen.', 'enakku reNDu naaLukku kaaychchal.']),
					line('Pharmacist', 'thala valikkudhaa?', 'Does your head hurt?'),
					you('aamaa, konjam valikkudhu.', 'Yes, it hurts a little.', ['aamaa, konjam valicheen.', 'illa, konjam valikkudhu.']),
					line('Pharmacist', 'indha maatthirai dhinamum muuNu vaaTTi saapDunga. saappaaTTukku appuRam.', 'Take this tablet three times a day. After food.'),
					you('sari, nanRi.', 'OK, thank you.', ['veeNDaam, nanRi.', 'sari, saapDunga.'])
				),
				choose(p('kaaram kammiyaa', 'Less spicy'), ['kaaram jaasthiyaa', 'kaaram illa jaasthi', 'konjam kaaram illa']),
				choose(p('enakku vayiRu valikkudhu', 'My stomach hurts'), ['naan vayiRu valikkudhu', 'en vayiRu irukkeen', 'enakku vayiRu veeNum']),
				fill('enakku muuNu ___ kaaychchal', 'naaLaa', ['naaLaa', 'naaLukku', 'naaLla'], 'I’ve had a fever for three days.'),
				build(p('oru masaalaa dhoosa paarsal kuDunga', 'One masala dosa to take away, please'), ['saapDuReen', 'veeNDaam']),
				listen(p('saappaaTTukku appuRam saapDunga', 'Take it after food'), ['Take it before food', 'Don’t eat', 'Take it with water']),
				speak(p('enakku reNDu naaLaa kaaychchal', 'I’ve had a fever for two days')),
				speak(p('bil kuDunga', 'The bill, please'))
			]
		},
		{
			id: 'real-life-2',
			title: 'Phone and home',
			vocab: [
				w('yaaru peesuRadhu?', 'who’s speaking?', 'phrase'),
				w('appuRam kuupDunga', 'call later, please', 'phrase'),
				w('nambar', 'number', 'noun'),
				w('karanT', 'electricity', 'noun'),
				w('thaNNi varala', 'water isn’t coming', 'phrase'),
				w('vaaDagai', 'rent', 'noun'),
				w('liiv', 'day off; leave', 'noun')
			],
			exercises: [
				dialogue(
					'Wrong number',
					'An unknown caller.',
					line('Caller', 'haloo, sureesh irukkaaraa?', 'Hello, is Suresh there?'),
					you('inga sureeshnu yaarum illa.', 'There’s no one called Suresh here.', ['naan sureesh illa illa.', 'sureesh varala.']),
					line('Caller', 'oo, mannichchiDunga. raangu nambar.', 'Oh, sorry. Wrong number.'),
					you('paravaalla.', 'No problem.', ['nanRi, vaa.', 'theriyaadhu.'])
				),
				dialogue(
					'Calling the owner',
					'The water has stopped in your flat.',
					line('Owner', 'haloo, sollunga.', 'Hello, go ahead.'),
					you('vaNakkam saar, naan muuNaavadhu maaDileerundhu peesuReen.', 'Hello sir, I’m calling from the third floor.', ['vaNakkam saar, naan muuNaavadhu maaDi.', 'vaNakkam saar, muuNaavadhu maaDi enga?']),
					line('Owner', 'sollunga, enna prachchanai?', 'Tell me, what’s the problem?'),
					you('kaalaileerundhu thaNNi varala.', 'Water hasn’t come since morning.', ['kaalaila thaNNi veeNum.', 'kaalaila thaNNi vandhuchchu.']),
					line('Owner', 'sari, plambar anuppuReen. madhiyam varuvaaru.', 'OK, I’ll send a plumber. He’ll come in the afternoon.'),
					you('romba nanRi.', 'Thanks a lot.', ['romba veeNDaam.', 'sari, naan vareen.'])
				),
				choose(p('yaaru peesuRadhu?', 'Who’s speaking?'), ['yaaru varudhu?', 'enna peesuRadhu?', 'yaarukku peesuRadhu?']),
				fill('avanga illa, ___ kuupDunga', 'appuRam', ['appuRam', 'neetthu', 'naaLaikku'], 'They’re not here, call later.'),
				build(p('karanT illa, eppoo varum?', 'There’s no power, when will it come?'), ['vandhuchchu', 'enga']),
				speak(p('appuRam kuupDunga', 'Call later, please')),
				speak(p('naaLaileerundhu enakku liiv', 'I’m on leave from tomorrow'))
			]
		}
	]
};
