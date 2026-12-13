import type { Unit } from '#lib/core/types.ts';
import {
	build, choose, dialogue, dictate, ex, fill, h, line, list, listen, match, meaning, p, para, say, speak, table, tip, transform, translate, w, you
} from './helpers';

export const joining: Unit = {
	id: 'joining',
	title: 'Joining ideas',
	subtitle: '“-i and then”, if (-re), even if (-ruu), because, and quoting with anta',
	sources: [
		{ resource: 'sridhar', where: '§1.1.2 subordinate clauses; §2.1.3.5 non-finite verbs' },
		{ resource: 'schiffman', where: 'Ch. 10–11, participles and conditionals' },
		{ resource: 'mccormack', where: 'Conversational connectives' }
	],
	notes: [
		h('Chaining actions with the participle'),
		para('Kannada rarely says “and” between verbs. Every action but the last goes into the *conjunctive participle* (“having done”), and only the final verb carries tense.'),
		table(
			['verb', 'participle'],
			[
				['maaDu', 'maaDi'],
				['hoogu', 'hoogi'],
				['baa', 'bandu'],
				['tinnu', 'tindu'],
				['koDu', 'koTTu'],
				['nooDu', 'nooDi']
			],
			[0, 1]
		),
		ex(
			p('uuTa maaDi bartiini', 'I’ll eat and come', { lit: 'meal having-done I’ll-come' }),
			p('manege hoogi malagtiini', 'I’ll go home and sleep'),
			p('angaDige hoogi haalu tagoNDu baa', 'Go to the shop and bring milk', { lit: 'shop-to having-gone milk having-taken come' })
		),
		tip('{{tagoNDu baa}} (“having taken, come”) = bring; {{tagoNDu hoogu}} = take away. Kannada builds many verbs this way.'),
		h('If: past stem + -re'),
		para('The conditional uses the past stem but isn’t past in meaning.'),
		ex(p('maLe bandre naanu baralla', 'If it rains, I won’t come'), p('samaya idre bartiini', 'If I have time, I’ll come'), p('niivu heeLidre maaDtiini', 'If you tell me, I’ll do it')),
		h('Even if: -ruu'),
		ex(p('eShTu heeLidruu keeLalla', 'No matter how much I tell him, he doesn’t listen')),
		h('Connectors'),
		table(
			['Kannada', 'meaning'],
			[
				['aadre', 'but'],
				['matte', 'and; again'],
				['aameele', 'then; later'],
				['yaakandre', 'because'],
				['adakke', 'that’s why'],
				['… aada meele', 'after …'],
				['…ooke munche', 'before …-ing']
			],
			[0]
		),
		h('Quoting: anta'),
		para('Kannada has no “that” for reported speech. Put the original words, then {{anta}} (“thus”), then the verb of saying.'),
		ex(
			p('avru naaLe bartaare anta heeLidru', 'They said they’d come tomorrow', { lit: '“they tomorrow will-come” thus they-said' }),
			p('idakke kannaDadalli eenu antaare?', 'What do you call this in Kannada?', { lit: 'to-this in-Kannada what they-say' })
		),
		tip('Also/even: add -uu. {{naanuu bartiini}} “I’ll come too”. Emphasis/only: add -ee. {{ivattee}} “today itself”.')
	],
	dialogue: dialogue(
		'Planning a trip',
		'Friends plan a Saturday trip to Nandi Hills.',
		line('Prakash', 'shanivaara nandi beTTakke hoogooNa?', 'Shall we go to Nandi Hills on Saturday?'),
		you('chennaagide! aadre maLe bandre?', 'Sounds good! But what if it rains?', ['chennaagide! matte maLe bartide.', 'chennaagilla! yaakandre maLe.']),
		line('Prakash', 'maLe bandruu hoogooNa. beLigge aidu gaNTege horaDooNa.', 'Even if it rains, let’s go. Let’s leave at five in the morning.'),
		you('sari. naanu tiNDi maaDi tagoNDu bartiini.', 'OK. I’ll make breakfast and bring it.', ['sari. naanu tiNDi maaDide tagoNDu bartiini.', 'sari. tiNDi maaDi tintiini.']),
		line('Prakash', 'suupar. riya kuuDa bartiini anta heeLidaLu.', 'Super. Riya said she’s coming too.', { lit: '“I’ll come too” thus Riya said' }),
		you('oLLedaaytu! naanuu nanna tammanna karkoNDu bartiini.', 'Great! I’ll bring my younger brother too.', ['oLLedaaytu! naanu nanna tamma bartaane.', 'oLLedaaytu! nanna tammange bartiini.'])
	),
	lessons: [
		{
			id: 'joining-1',
			title: 'And then…',
			vocab: [
				w('maaDi', 'having done (and)', 'verb'),
				w('hoogi', 'having gone (and)', 'verb'),
				w('bandu', 'having come (and)', 'verb'),
				w('tagoNDu baa', 'bring', 'phrase', { lit: 'having-taken come' }),
				w('tagoNDu hoogu', 'take (away)', 'phrase'),
				w('aameele', 'then; later', 'adv'),
				w('snaana', 'bath', 'noun'),
				w('aada meele', 'after (it’s done)', 'phrase'),
				w('hoogooke munche', 'before going', 'phrase')
			],
			exercises: [
				choose(p('uuTa maaDi bartiini', 'I’ll eat and come'), ['uuTa maaDtiini bartiini', 'uuTa maaDide bartiini', 'uuTa maaDi bande']),
				choose(p('angaDige hoogi haalu tagoNDu baa', 'Go to the shop and bring milk'), ['angaDige hoogu haalu tagoNDu baa', 'angaDige hoogi haalu tagoNDu hoogu', 'angaDiyalli hoogi haalu baa']),
				fill('naanu snaana ___ tiNDi tintiini', 'maaDi', ['maaDi', 'maaDtiini', 'maaDide'], 'I’ll bathe and (then) eat breakfast.'),
				fill('avru manege ___ malagidru', 'hoogi', ['hoogi', 'hoodru', 'hoogtaare'], 'They went home and slept.'),
				fill('uuTa ___ meele kaafi kuDiyooNa', 'aada', ['aada', 'aaytu', 'aagi'], 'Let’s drink coffee after the meal.'),
				transform('Join into one sentence', p('naanu manege hoogtiini. naanu malagtiini.', 'I’ll go home. I’ll sleep.'), p('naanu manege hoogi malagtiini', 'I’ll go home and sleep'), ['naanu manege hoogtiini malagtiini', 'naanu manege hoogide malagtiini'], {
					explain: 'Every verb except the last becomes a participle: hoogu → hoogi.'
				}),
				transform('Join into one sentence', p('avLu bandaLu. avLu kuutkoNDaLu.', 'She came. She sat down.'), p('avLu bandu kuutkoNDaLu', 'She came and sat down'), ['avLu bandaLu kuutkoNDaLu', 'avLu baa kuutkoNDaLu']),
				build(p('nanna pustaka tagoNDu baa', 'Bring my book'), ['hoogu', 'nimma']),
				build(p('hoogooke munche foonu maaDi', 'Call before you go'), ['aada', 'meele']),
				say(p('uuTa maaDi bartiini', 'I’ll eat and come')),
				speak(p('nanna pustaka tagoNDu baa', 'Bring my book')),
				speak(p('aameele foonu maaDtiini', 'I’ll call later'))
			]
		},
		{
			id: 'joining-2',
			title: 'If, but, because, said that',
			vocab: [
				w('bandre', 'if (it/you) come(s)', 'verb'),
				w('idre', 'if there is', 'verb'),
				w('heeLidruu', 'even if (I) tell', 'verb'),
				w('aadre', 'but', 'particle'),
				w('yaakandre', 'because', 'particle'),
				w('adakke', 'that’s why', 'particle'),
				w('anta', '(quotation marker) “…”', 'particle'),
				w('antaare', 'they call (it); people say', 'verb'),
				w('kuuDa', 'also; together', 'adv'),
				w('naanuu', 'me too; I also', 'pron')
			],
			exercises: [
				choose(p('maLe bandre naanu baralla', 'If it rains, I won’t come'), ['maLe bantu naanu baralla', 'maLe barutte naanu baralla', 'maLe bandruu naanu bartiini']),
				fill('samaya ___ bartiini', 'idre', ['idre', 'ide', 'idruu'], 'If I have time, I’ll come.'),
				fill('eShTu ___ avnu keeLalla', 'heeLidruu', ['heeLidruu', 'heeLidre', 'heeLide'], 'However much I tell him, he doesn’t listen.'),
				fill('nange kannaDa swalpa barutte, ___ chennaagi baralla', 'aadre', ['aadre', 'adakke', 'yaakandre'], 'I know a little Kannada, but not well.'),
				fill('naanu baralla, ___ nange jvara ide', 'yaakandre', ['yaakandre', 'aadre', 'adakke'], 'I won’t come, because I have a fever.'),
				build(p('idakke kannaDadalli eenu antaare?', 'What do you call this in Kannada?'), ['heeLi', 'yaaru']),
				build(p('avru naaLe bartaare anta heeLidru', 'They said they’d come tomorrow'), ['heeLi', 'bandru']),
				transform('Report it with anta', p('naanu bartiini', '“I’ll come.”'), p('naanu bartiini anta heeLi', 'Tell them I’ll come'), ['naanu bartiini heeLi anta', 'naanu bande anta heeLi']),
				transform('Add “too”', p('naanu bartiini', 'I’ll come'), p('naanuu bartiini', 'I’ll come too'), ['naanee bartiini', 'naanu kuuDa illa bartiini'], {
					explain: 'Lengthen the final vowel: naanu → naanuu. (kuuDa also works: naanu kuuDa bartiini.)'
				}),
				translate(p('niivu heeLidre maaDtiini', 'If you tell me, I’ll do it', { altEn: ['If you say so I will do it', 'if you tell me i will do it'] })),
				speak(p('idakke kannaDadalli eenu antaare?', 'What do you call this in Kannada?')),
				speak(p('samaya idre bartiini', 'If I have time, I’ll come'))
			]
		}
	],
	drills: ['modals']
};

export const relatives: Unit = {
	id: 'relatives',
	title: 'The film I saw',
	subtitle: 'Relative participles, “the one who…”, verbal nouns, and “when”',
	sources: [
		{ resource: 'sridhar', where: '§1.1.2.3 relative clauses' },
		{ resource: 'schiffman', where: 'Ch. 11, relative participles and nominalisation' }
	],
	notes: [
		h('No “who / which / that”'),
		para('English relative clauses come *after* the noun (“the film that I saw”). In Kannada the whole clause comes **before** the noun, ending in a *relative participle*.'),
		table(
			['', 'form', 'example'],
			[
				['past', 'past stem + a', 'naanu nooDida sinimaa — the film I saw'],
				['non-past', 'stem + oo', 'kannaDa maataaDoo jana — people who speak Kannada'],
				['negative', 'infinitive + ada', 'barada jana — people who didn’t come']
			],
			[]
		),
		ex(p('ninne banda huDuga', 'the boy who came yesterday'), p('naanu kelsa maaDoo aafiisu', 'the office where I work')),
		h('The one who…: add a pronoun ending'),
		para('Attach -avnu / -avLu / -avru / -adu (from avnu, avLu…) to make “the one who”. -iddu means “the thing that / what”.'),
		ex(p('bandavru yaaru?', 'Who’s the person who came?'), p('niivu heeLiddu nija', 'What you said is true'), p('nange beekaagiddu idu', 'This is what I needed')),
		h('Verbal nouns: -oodu'),
		para('stem + -oodu turns a verb into a noun: “(the act of) doing”.'),
		ex(p('kannaDa kaliyoodu kaShTa alla', 'Learning Kannada isn’t hard'), p('nange aDige maaDoodu iShTa', 'I like cooking')),
		h('When: -aaga'),
		ex(p('naanu bandaaga avru maneli iralilla', 'When I came, they weren’t home'), p('chikkavnaagiddaaga', 'when (I) was little')),
		tip('These structures are where spoken Kannada starts to feel fluent: {{niivu heeLiddu artha aaytu}} “I understood what you said”.')
	],
	dialogue: dialogue(
		'Who was that?',
		'After a wedding reception, chatting with your host.',
		you('ninne nimma maneli banda avru yaaru?', 'Who was the person who came to your house yesterday?', ['ninne nimma maneli bartaare avru yaaru?', 'ninne nimma mane bandavnu yaaru?']),
		line('Host', 'avru nanna maava. dubaiyalli kelsa maaDtaare.', 'He’s my uncle. He works in Dubai.'),
		you('avru maaDida biriyaani tumba chennaagittu!', 'The biryani he made was really good!', ['avru maaDtaare biriyaani tumba chennaagittu!', 'avru maaDoodu biriyaani chennaagide!']),
		line('Host', 'houdu, avrige aDige maaDoodu tumba iShTa.', 'Yes, he loves cooking.')
	),
	lessons: [
		{
			id: 'relatives-1',
			title: 'The … that I …',
			vocab: [
				w('nooDida', '(which was) seen', 'verb'),
				w('banda', '(who) came', 'verb'),
				w('maaDoo', '(who) does', 'verb'),
				w('maataaDoo', '(who) speaks', 'verb'),
				w('bandavru', 'the person who came', 'noun'),
				w('heeLiddu', 'what (someone) said', 'noun'),
				w('jana', 'people', 'noun'),
				w('maava', 'uncle (mother’s brother); father-in-law', 'noun')
			],
			exercises: [
				choose(p('naanu nooDida sinimaa', 'the film I saw'), ['naanu nooDtiini sinimaa', 'sinimaa naanu nooDida', 'naanu nooDide sinimaa']),
				choose(p('kannaDa maataaDoo jana', 'people who speak Kannada'), ['kannaDa maataaDtaare jana', 'jana kannaDa maataaDoo', 'kannaDa maataaDida jana']),
				fill('ninne ___ huDuga nanna tamma', 'banda', ['banda', 'bartaane', 'bandu'], 'The boy who came yesterday is my younger brother.'),
				fill('niivu ___ nija', 'heeLiddu', ['heeLiddu', 'heeLida', 'heeLtiiri'], 'What you said is true.'),
				fill('___ yaaru?', 'bandavru', ['bandavru', 'bandru', 'banda'], 'Who’s the person who came?'),
				transform('Make it a noun phrase', p('naanu ii pustaka oodide', 'I read this book'), p('naanu oodida pustaka', 'the book I read'), ['naanu oodide pustaka', 'pustaka naanu oodida']),
				transform('Make it a noun phrase', p('aa huDugi bengaLuuralli kelsa maaDtaaLe', 'That girl works in Bengaluru'), p('bengaLuuralli kelsa maaDoo huDugi', 'the girl who works in Bengaluru'), ['bengaLuuralli kelsa maaDtaaLe huDugi', 'huDugi bengaLuuralli kelsa maaDoo']),
				build(p('naanu ninne nooDida sinimaa chennaagittu', 'The film I saw yesterday was good'), ['nooDide', 'chennaagide']),
				build(p('niivu heeLiddu nange artha aaytu', 'I understood what you said'), ['heeLida', 'naanu']),
				listen(p('niivu heeLiddu sari', 'What you said is right'), ['You said it wrong', 'Tell me again', 'Who said that?']),
				speak(p('niivu heeLiddu nange artha aaytu', 'I understood what you said')),
				speak(p('bandavru yaaru?', 'Who came?'))
			]
		},
		{
			id: 'relatives-2',
			title: 'Doing, and when',
			vocab: [
				w('kaliyoodu', 'learning', 'noun'),
				w('maaDoodu', 'doing', 'noun'),
				w('oodoodu', 'reading; studying', 'noun'),
				w('bandaaga', 'when (someone) came', 'phrase'),
				w('chikkavnaagiddaaga', 'when (I/he) was little', 'phrase'),
				w('niShiddha', 'prohibited', 'adj'),
				w('aDige', 'cooking', 'noun')
			],
			exercises: [
				choose(p('kannaDa kaliyoodu kaShTa alla', 'Learning Kannada isn’t difficult'), ['kannaDa kalitiini kaShTa alla', 'kannaDa kalitu kaShTa illa', 'kannaDa kaliyalla kaShTa']),
				fill('nange aDige ___ tumba iShTa', 'maaDoodu', ['maaDoodu', 'maaDtiini', 'maaDida'], 'I really like cooking.'),
				fill('illi sigareeT seedoodu ___', 'niShiddha', ['niShiddha', 'iShTa', 'beeku'], 'Smoking is prohibited here.'),
				fill('naanu ___ avru maneli iralilla', 'bandaaga', ['bandaaga', 'bandre', 'bandu'], 'When I came, they weren’t home.'),
				transform('Turn the verb into a noun (“-ing”)', p('naanu oodtiini', 'I study'), p('oodoodu', 'studying'), ['oodida', 'oodi']),
				build(p('naanu chikkavnaagiddaaga maisuuralli idde', 'When I was little I lived in Mysuru'), ['iddiini', 'maisuurige']),
				build(p('nange oodoodu iShTa', 'I like reading'), ['oodtiini', 'beeku']),
				meaning(p('naanu bandaaga maLe bartittu', 'When I came, it was raining'), ['If I come, it will rain', 'I came because it rained', 'It rained after I came']),
				translate(p('kannaDa maataaDoodu sulabha', 'Speaking Kannada is easy')),
				say(p('nange aDige maaDoodu iShTa', 'I like cooking')),
				speak(p('kannaDa kaliyoodu kaShTa alla', 'Learning Kannada isn’t hard')),
				dictate(p('naanu bandaaga', 'when I came'))
			]
		}
	]
};

export const realLife: Unit = {
	id: 'real-life',
	title: 'Real conversations',
	subtitle: 'Darshini, doctor, phone, house help — everything together',
	sources: [
		{ resource: 'kannadagottilla', where: 'Situational Kannada' },
		{ resource: 'kannada-kali', where: 'Conversation lessons' }
	],
	notes: [
		h('Putting it together'),
		para('This unit has no new grammar. Each lesson is a set of situations where you play your part out loud. Aim to answer *before* looking at the options.'),
		list(
			'**Darshini / restaurant**: ordering, “parcel”, the bill.',
			'**Doctor / pharmacy**: describing symptoms with dative subjects.',
			'**Phone calls**: who’s speaking, leaving a message.',
			'**At home**: talking to a landlord, cook or house help.'
		),
		tip('Kannadigas switch freely into English for technical words (bill, parcel, current, bank). Don’t hesitate to do the same; keep the grammar Kannada.')
	],
	dialogue: dialogue(
		'At a darshini',
		'A standing-room breakfast place. You order at the counter.',
		line('Cashier', 'eenu beeku?', 'What do you want?'),
		you('ondu masaale doose, eraDu iDli, ondu kaafi.', 'One masala dosa, two idlis, one coffee.', ['ondu masaale doose beeDa.', 'ondu masaale doose eShTu?']),
		line('Cashier', 'illi tinnoodaa, paarsalaa?', 'Eating here or parcel?'),
		you('illi tintiini.', 'I’ll eat here.', ['illi tinde.', 'paarsal tintiini.']),
		line('Cashier', 'nuura ippattu ruupaayi.', '120 rupees.'),
		you('jipe maaDbahudaa?', 'Can I pay by UPI?', ['jipe maaDbeeku?', 'jipe maaDide?'], { note: 'jipe = GPay; people also say “scan maaDtiini”.' }),
		line('Cashier', 'maaDi, kyuuaar alli ide.', 'Go ahead, the QR code is there.')
	),
	lessons: [
		{
			id: 'real-life-1',
			title: 'Restaurant and pharmacy',
			vocab: [
				w('masaale doose', 'masala dosa', 'noun'),
				w('iDli', 'idli', 'noun'),
				w('paarsal', 'takeaway, parcel', 'noun'),
				w('bil koDi', 'bring the bill, please', 'phrase'),
				w('khaara', 'spicy', 'adj'),
				w('jvara', 'fever', 'noun'),
				w('kemmu', 'cough', 'noun'),
				w('hoTTe nooyutte', 'stomach hurts', 'phrase'),
				w('maatre', 'tablet, pill', 'noun'),
				w('dinadinda', 'since … days', 'phrase')
			],
			exercises: [
				dialogue(
					'Ordering lunch',
					'A sit-down restaurant at lunchtime.',
					line('Waiter', 'eenu tagoLtiira?', 'What will you have?'),
					you('ondu uuTa koDi. tumba khaara beeDa.', 'One meal please. Not too spicy.', ['ondu uuTa beeDa. tumba khaara koDi.', 'ondu uuTa eShTu? khaara.']),
					line('Waiter', 'kuDiyakke eenu?', 'Anything to drink?'),
					you('ondu baaTal niiru.', 'A bottle of water.', ['ondu baaTal niiru tagoLLi.', 'niiru beeDa.']),
					line('Waiter', 'sari.', 'OK.'),
					you('bil koDi.', 'The bill, please.', ['bil tagoLLi.', 'bil eShTu aagatte koDi?'])
				),
				dialogue(
					'At the pharmacy',
					'You’ve had a cold for a few days.',
					line('Pharmacist', 'eenu aaytu?', 'What happened?'),
					you('nange eraDu dinadinda jvara matte kemmu ide.', 'I’ve had fever and cough for two days.', ['naanu eraDu dina jvara iddiini.', 'nange eraDu dinakke jvara.']),
					line('Pharmacist', 'tale nooyuttaa?', 'Does your head hurt?'),
					you('houdu, swalpa nooyutte.', 'Yes, it hurts a little.', ['houdu, swalpa nooydu.', 'illa, swalpa nooyutte.']),
					line('Pharmacist', 'ii maatre dina muuru sala tagoLLi. uuTa aada meele.', 'Take this tablet three times a day. After meals.'),
					you('sari, dhanyavaada.', 'OK, thank you.', ['beeDa, dhanyavaada.', 'sari, uuTa maaDi.'])
				),
				choose(p('tumba khaara beeDa', 'Not too spicy'), ['tumba khaara beeku', 'khaara illa tumba', 'swalpa khaara alla']),
				choose(p('nange hoTTe nooyutte', 'My stomach hurts'), ['naanu hoTTe nooyutte', 'nanna hoTTe iddiini', 'nange hoTTe beeku']),
				fill('nange muuru ___ jvara ide', 'dinadinda', ['dinadinda', 'dinakke', 'dinadalli'], 'I’ve had a fever for three days.'),
				build(p('ondu masaale doose paarsal koDi', 'One masala dosa to take away, please'), ['tintiini', 'beeDa']),
				listen(p('uuTa aada meele tagoLLi', 'Take it after meals'), ['Take it before meals', 'Don’t eat', 'Take it with water']),
				speak(p('nange eraDu dinadinda jvara ide', 'I’ve had a fever for two days')),
				speak(p('bil koDi', 'The bill, please'))
			]
		},
		{
			id: 'real-life-2',
			title: 'Phone and home',
			vocab: [
				w('yaaru maataaDtiddiira?', 'Who’s speaking?', 'phrase'),
				w('aameele foonu maaDi', 'call later, please', 'phrase'),
				w('nambar', 'number', 'noun'),
				w('karenT', 'electricity', 'noun'),
				w('niiru bartilla', 'water isn’t coming', 'phrase'),
				w('ripeeri', 'repair', 'noun'),
				w('baaDige', 'rent', 'noun'),
				w('naaLeyinda', 'from tomorrow', 'phrase'),
				w('rajaa', 'holiday; day off', 'noun')
			],
			exercises: [
				dialogue(
					'Wrong number',
					'Your phone rings; an unknown caller.',
					line('Caller', 'haloo, sureesh idaaraa?', 'Hello, is Suresh there?'),
					you('illi sureesh anta yaaruu illa.', 'There’s no one called Suresh here.', ['naanu sureesh alla illa.', 'sureesh baralilla.']),
					line('Caller', 'oh, kShamisi. raang nambar.', 'Oh, sorry. Wrong number.'),
					you('paravaagilla.', 'No problem.', ['dhanyavaada, baa.', 'gottilla.'])
				),
				dialogue(
					'Calling the landlord',
					'The water supply has stopped.',
					line('Landlord', 'haloo, heeLi.', 'Hello, tell me.'),
					you('namaskaara saar, naanu muuraneeya mahaDiyinda maataaDtiddiini.', 'Hello sir, I’m calling from the third floor.', ['namaskaara saar, naanu muuraneeya mahaDi.', 'namaskaara saar, muuraneeya mahaDi ellide?']),
					line('Landlord', 'heeLi, eenu samasye?', 'Tell me, what’s the problem?'),
					you('beLiggeyinda niiru bartilla.', 'Water hasn’t been coming since morning.', ['beLigge niiru beeku.', 'beLigge niiru bantu.']),
					line('Landlord', 'sari, plambar kaListiini. madhyaana bartaane.', 'OK, I’ll send a plumber. He’ll come in the afternoon.'),
					you('tumba dhanyavaada.', 'Thanks a lot.', ['tumba beeDa.', 'sari, naanu bartiini.'])
				),
				dialogue(
					'Talking to your cook',
					'Your cook arrives in the morning.',
					line('Cook', 'ivattu eenu aDige maaDli?', 'What should I cook today?'),
					you('chapaati matte palya maaDi. khaara kammi haaki.', 'Make chapati and a vegetable dish. Put less chilli.', ['chapaati matte palya maaDtiini.', 'chapaati palya maaDide.']),
					line('Cook', 'sari. naaLe nange rajaa beeku.', 'OK. I need a day off tomorrow.'),
					you('paravaagilla. naaDiddu bartiiraa?', 'No problem. Will you come the day after?', ['paravaagilla. ninne bandraa?', 'beeDa. naaDiddu bartiini.'])
				),
				choose(p('yaaru maataaDtiddiira?', 'Who’s speaking?'), ['yaaru bartiddiira?', 'eenu maataaDtiddiira?', 'yaarige maataaDtiddiira?']),
				fill('avru illa, ___ foonu maaDi', 'aameele', ['aameele', 'ninne', 'monne'], 'They’re not here, call later.'),
				build(p('karenT illa, yaavaaga barutte?', 'There’s no power, when will it come?'), ['bantu', 'elli']),
				speak(p('aameele foonu maaDi', 'Call later, please')),
				speak(p('naaLeyinda naanu rajaa', 'I’m on leave from tomorrow'))
			]
		}
	]
};
