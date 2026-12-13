import type { Unit } from '#lib/core/types.ts';
import {
	build, choose, dialogue, dictate, ex, fill, h, line, list, listen, match, meaning, p, para, say, speak, table, tip, transform, translate, w, you
} from './helpers';

export const sounds: Unit = {
	id: 'sounds',
	title: 'Sounds of spoken Kannada',
	subtitle: 'Long vowels, retroflex consonants, and the spoken/written split',
	sources: [
		{ resource: 'mccormack', where: 'Introduction: the spoken styles' },
		{ resource: 'schiffman', where: 'Ch. 1, Phonology' },
		{ resource: 'kannada-kali', where: 'Lesson 1' }
	],
	notes: [
		h('Two Kannadas'),
		para(
			'Kannada is *diglossic*: the written standard (books, news, signs) differs noticeably from everyday speech. Ask someone in Bengaluru “where are you going?” and you’ll hear {{ellige hoogtiddiira?}}, not the textbook {{ellige hooguttiddiiri?}}. This course teaches the **spoken** form first and shows the written form as *formal* wherever it differs.'
		),
		tip('Toggle “Show formal” on any phrase to compare. Read the formal form; speak the spoken one.'),
		h('Vowel length changes meaning'),
		para('Long vowels are written doubled in our romanization (aa, ii, uu, ee, oo) and are held roughly twice as long. Short e and o are clipped — there is no English equivalent, so imitate the audio.'),
		ex(p('pada', 'word'), p('paada', 'foot'), p('kaalu', 'leg'), p('kaaLu', 'grain, seed')),
		h('Dental vs retroflex'),
		para(
			'Kannada has two t-sounds, two d-sounds, two n-sounds and two l-sounds. Dental ones (t d n l) are made with the tongue against the teeth; retroflex ones (written with capitals: **T D N L**) curl the tongue tip back. English t/d sit in between, so Kannadigas hear English “t” as retroflex.'
		),
		ex(p('huli', 'tiger'), p('huLi', 'sour; tamarind'), p('bale', 'net'), p('baLe', 'bangle'), p('ele', 'leaf'), p('eLe', 'thread; pull')),
		h('Doubled consonants'),
		para('A doubled consonant is held: {{akka}} (elder sister), {{amma}} (mother), {{hattu}} (ten). Pause slightly on the consonant, as in Italian.'),
		h('Words end in vowels'),
		para('Native words end in a vowel, so English loans gain one: bus → {{bassu}}, phone → {{foonu}}, office → {{aafiisu}}. You’ll hear both, and Kannadigas use a lot of English.'),
		tip('Script is optional in this course, but every phrase shows it. Learning to *read* it later is easy because the spelling is phonetic — see the Script page.')
	],
	lessons: [
		{
			id: 'sounds-1',
			title: 'First words',
			vocab: [
				w('namaskaara', 'hello (respectful greeting)', 'phrase'),
				w('houdu', 'yes', 'particle'),
				w('illa', 'no; there isn’t', 'particle'),
				w('sari', 'OK; right', 'particle'),
				w('dhanyavaada', 'thank you', 'phrase', { alt: ['dhanyavaadagaLu'] }),
				w('swalpa', 'a little', 'adv'),
				w('tumba', 'very; a lot', 'adv'),
				w('beeku', 'want; need', 'phrase'),
				w('beeDa', 'don’t want', 'phrase'),
				w('niiru', 'water', 'noun'),
				w('kaafi', 'coffee', 'noun'),
				w('uuTa', 'meal; lunch/dinner', 'noun')
			],
			exercises: [
				meaning(p('namaskaara', 'hello'), ['thank you', 'yes', 'goodbye']),
				meaning(p('houdu', 'yes'), ['no', 'OK', 'a little']),
				choose(p('illa', 'no'), ['houdu', 'sari', 'beeDa']),
				listen(p('dhanyavaada', 'thank you'), ['hello', 'sorry', 'water']),
				choose(p('kaafi beeku', 'I want coffee'), ['kaafi beeDa', 'niiru beeku', 'uuTa beeku'], {
					explain: 'beeku = want/need. Kannada puts the verb-like word last: “coffee want”.'
				}),
				choose(p('niiru beeDa', 'I don’t want water'), ['niiru beeku', 'kaafi beeDa', 'niiru illa']),
				build(p('swalpa niiru beeku', 'I want a little water'), ['tumba', 'beeDa']),
				match(p('houdu', 'yes'), p('illa', 'no'), p('sari', 'OK'), p('tumba', 'very / a lot'), p('swalpa', 'a little')),
				say(p('tumba dhanyavaada', 'thank you very much')),
				speak(p('namaskaara', 'hello')),
				speak(p('swalpa kaafi beeku', 'I want a little coffee')),
				translate(p('uuTa beeDa', 'I don’t want food', { altEn: ['no food'] }))
			]
		},
		{
			id: 'sounds-2',
			title: 'Hearing the difference',
			vocab: [
				w('huli', 'tiger', 'noun'),
				w('huLi', 'sour; tamarind', 'adj'),
				w('pada', 'word', 'noun'),
				w('paada', 'foot', 'noun'),
				w('baLe', 'bangle', 'noun'),
				w('akka', 'elder sister', 'noun'),
				w('amma', 'mother', 'noun'),
				w('appa', 'father', 'noun'),
				w('hattu', 'ten', 'num')
			],
			exercises: [
				listen(p('huLi', 'sour'), ['tiger'], { explain: 'Retroflex L (tongue curled back) — huLi is sour; huli (plain l) is tiger.' }),
				listen(p('huli', 'tiger'), ['sour'], { explain: 'Plain dental l: huli = tiger.' }),
				listen(p('paada', 'foot'), ['word'], { explain: 'Long aa — paada (foot) vs pada (word).' }),
				listen(p('pada', 'word'), ['foot']),
				listen(p('baLe', 'bangle'), ['net']),
				dictate(p('akka', 'elder sister'), { explain: 'Doubled kk — hold the k.' }),
				dictate(p('amma', 'mother')),
				meaning(p('appa', 'father'), ['mother', 'elder sister', 'ten']),
				speak(p('huLi', 'sour')),
				speak(p('huli', 'tiger')),
				speak(p('paada', 'foot')),
				speak(p('hattu', 'ten'))
			]
		}
	]
};

export const greetings: Unit = {
	id: 'greetings',
	title: 'Greetings & introductions',
	subtitle: 'No word for “is”, polite niivu, and yes/no questions with -aa',
	sources: [
		{ resource: 'kannada-kali', where: 'Lessons 1–2' },
		{ resource: 'schiffman', where: 'Ch. 3, equational sentences' },
		{ resource: 'kannadagottilla', where: 'Greetings' }
	],
	notes: [
		h('“I Priya” — no word for “am / is / are”'),
		para('Sentences that say what something *is* simply put two things side by side. The verb “to be” is not used for identity.'),
		ex(p('naanu priya', 'I am Priya', { lit: 'I Priya' }), p('nanna hesaru priya', 'My name is Priya', { lit: 'my name Priya' }), p('avru nanna appa', 'He is my father', { lit: 'he(respectful) my father' })),
		h('niinu vs niivu'),
		para('{{niinu}} is “you” for friends, children and family younger than you. {{niivu}} is plural *and* the polite singular — use it with anyone you don’t know well, elders, shopkeepers, auto drivers. When in doubt, use {{niivu}}.'),
		table(['', 'informal', 'polite'], [['you', 'niinu', 'niivu'], ['your', 'ninna', 'nimma'], ['How are you?', 'heegiddiiya?', 'heegiddiira?']], [1, 2]),
		h('Yes/no questions: add -aa'),
		para('Turn a statement into a question by lengthening the last vowel to -aa. Question words (what, where…) don’t need it.'),
		ex(
			p('niivu kannaDigaraa?', 'Are you a Kannadiga?', { lit: 'you Kannadiga-?' }),
			p('idu nimma maneyaa?', 'Is this your house?'),
			p('nimma hesaru eenu?', 'What is your name?', { lit: 'your name what' })
		),
		h('Leaving'),
		para('Kannadigas don’t say “goodbye” literally; they say “go and come” — a promise to return. {{hoogbartiini}} (“I’ll go and come”) from the person leaving, {{hoogi banni}} (“go and come”) from the host.'),
		tip('{{namaskaara}} with palms together works any time of day. Among friends, “hi” and “bye” are common too.')
	],
	dialogue: dialogue(
		'Meeting a neighbour',
		'You’ve just moved into a flat in Jayanagar. Your neighbour, an older woman, greets you.',
		line('Neighbour', 'namaskaara!', 'Hello!'),
		you('namaskaara, heegiddiira?', 'Hello, how are you?', ['namaskaara, heegiddiiya?', 'dhanyavaada, heegiddiira?']),
		line('Neighbour', 'chennaagiddiini. nimma hesaru eenu?', 'I’m well. What’s your name?'),
		you('nanna hesaru aleks. nimma hesaru?', 'My name is Alex. Your name?', ['ninna hesaru aleks.', 'nanna hesaru eenu?']),
		line('Neighbour', 'nanna hesaru shaarada. niivu elliyavru?', 'My name is Sharada. Where are you from?'),
		you('naanu lanDaninda bandiddiini.', 'I’ve come from London.', ['naanu lanDan.', 'niivu lanDaninda bandiddiira.']),
		line('Neighbour', 'oho! kannaDa gottaa?', 'Oh! Do you know Kannada?'),
		you('swalpa swalpa gottu.', 'I know a little.', ['tumba gottilla.', 'houdu, kannaDa.']),
		line('Neighbour', 'tumba santooSha. matte sigooNa!', 'Very happy (to hear it). See you again!'),
		you('hoogbartiini!', 'Bye! (I’ll go and come)', ['hoogi banni!', 'namaskaara, heegiddiira?'], {
			note: 'The person leaving says hoogbartiini; the one staying says hoogi banni.'
		})
	),
	lessons: [
		{
			id: 'greetings-1',
			title: 'Hello, how are you?',
			vocab: [
				w('heegiddiira?', 'How are you? (polite)', 'phrase', { formal: 'heegiddiiri?' }),
				w('heegiddiiya?', 'How are you? (informal)', 'phrase'),
				w('chennaagiddiini', 'I’m fine / well', 'phrase', { formal: 'chennaagiddeene' }),
				w('niivu?', 'And you? (polite)', 'phrase'),
				w('naanu', 'I', 'pron'),
				w('niinu', 'you (informal)', 'pron'),
				w('niivu', 'you (polite / plural)', 'pron'),
				w('kShamisi', 'sorry; excuse me', 'phrase'),
				w('paravaagilla', 'no problem; it’s OK', 'phrase'),
				w('hoogbartiini', 'bye (said by person leaving)', 'phrase'),
				w('hoogi banni', 'bye (said to person leaving, polite)', 'phrase'),
				w('matte sigooNa', 'see you again', 'phrase')
			],
			exercises: [
				meaning(p('heegiddiira?', 'How are you?'), ['What is your name?', 'Where are you going?', 'Thank you']),
				choose(p('chennaagiddiini', 'I’m fine'), ['heegiddiira?', 'paravaagilla', 'kShamisi']),
				choose(p('heegiddiira?', 'How are you? (to a shopkeeper)'), ['heegiddiiya?', 'chennaagiddiini', 'niinu?'], {
					explain: 'A shopkeeper is not a close friend — use the polite heegiddiira.'
				}),
				choose(p('heegiddiiya?', 'How are you? (to your little cousin)'), ['heegiddiira?', 'niivu?', 'hoogi banni'], {
					explain: 'Informal niinu-forms are for close friends and younger family.'
				}),
				match(p('kShamisi', 'sorry'), p('paravaagilla', 'no problem'), p('matte sigooNa', 'see you again'), p('hoogbartiini', 'bye (I’m leaving)')),
				build(p('chennaagiddiini, niivu?', 'I’m fine, and you?'), ['niinu', 'heegiddiiya']),
				fill('kShamisi! — ___', 'paravaagilla', ['paravaagilla', 'chennaagiddiini', 'namaskaara'], '“Sorry!” — “No problem.”'),
				say(p('namaskaara, heegiddiira?', 'Hello, how are you? (polite)')),
				translate(p('kShamisi', 'sorry', { altEn: ['excuse me'] })),
				speak(p('chennaagiddiini, niivu?', 'I’m fine, and you?')),
				speak(p('hoogbartiini', 'Bye! (I’m leaving)')),
				meaning(p('hoogi banni', 'Bye (to someone leaving)'), ['Come in', 'Go away', 'See you tomorrow'], {
					explain: 'Literally “go and come” — the host’s way of saying goodbye.'
				})
			]
		},
		{
			id: 'greetings-2',
			title: 'Names and where you’re from',
			vocab: [
				w('hesaru', 'name', 'noun'),
				w('nanna', 'my', 'pron'),
				w('nimma', 'your (polite)', 'pron'),
				w('ninna', 'your (informal)', 'pron'),
				w('eenu', 'what', 'question'),
				w('elli', 'where', 'question'),
				w('elliyavru?', 'Where are you from? (polite)', 'phrase'),
				w('…inda bandiddiini', 'I’ve come from …', 'phrase'),
				w('kannaDa gottaa?', 'Do you know Kannada?', 'phrase'),
				w('swalpa swalpa', 'a little bit', 'phrase'),
				w('santooSha', 'happiness; pleased', 'noun'),
				w('nimmannu nooDi santooSha aaytu', 'Nice to meet you', 'phrase', { lit: 'having seen you, happiness happened' })
			],
			exercises: [
				choose(p('nimma hesaru eenu?', 'What is your name? (polite)'), ['nanna hesaru eenu?', 'ninna hesaru?', 'niivu elliyavru?']),
				build(p('nanna hesaru ravi', 'My name is Ravi'), ['nimma', 'eenu']),
				build(p('nimma hesaru eenu?', 'What is your name?'), ['nanna', 'elli']),
				meaning(p('niivu elliyavru?', 'Where are you from?'), ['What is your name?', 'How are you?', 'Where are you going?']),
				fill('___ hesaru eenu?', 'ninna', ['ninna', 'naanu', 'niinu'], 'What’s your name? (to a child)', {
					explain: 'Possessive “your” (informal) is ninna; niinu is “you” as subject.'
				}),
				say(p('naanu ravi', 'I am Ravi'), { explain: 'No “am” — just put the two words together.' }),
				transform('Make it a yes/no question', p('niivu kannaDigaru', 'You are a Kannadiga'), p('niivu kannaDigaraa?', 'Are you a Kannadiga?'), ['niivu eenu kannaDigaru?', 'kannaDigaru niivu'], {
					explain: 'Lengthen the final vowel to -aa: kannaDigaru → kannaDigaraa.'
				}),
				transform('Make it a yes/no question', p('idu nimma mane', 'This is your house'), p('idu nimma maneyaa?', 'Is this your house?'), ['idu nimma mane eenu?', 'idu maneyaa nimma'], {
					explain: 'After e, a y glide appears: mane → maneyaa.'
				}),
				match(p('eenu', 'what'), p('elli', 'where'), p('hesaru', 'name'), p('nimma', 'your (polite)')),
				listen(p('kannaDa gottaa?', 'Do you know Kannada?'), ['Is this Kannada?', 'Where is Karnataka?', 'Do you speak English?']),
				choose(p('swalpa swalpa gottu', 'I know a little'), ['tumba gottu', 'gottilla', 'swalpa beeku']),
				speak(p('nimmannu nooDi santooSha aaytu', 'Nice to meet you')),
				speak(p('nanna hesaru', 'My name is … (then add your name)'))
			]
		}
	]
};

export const thisThat: Unit = {
	id: 'this-that',
	title: 'This, that, who, whose',
	subtitle: 'idu/adu, respect in pronouns, alla “is not”',
	sources: [
		{ resource: 'sridhar', where: '§2.1 pronouns; §1.11 negation' },
		{ resource: 'kannada-kali', where: 'Lesson 3' }
	],
	notes: [
		h('Near (i-) and far (a-)'),
		para('Kannada demonstratives come in pairs: **i-** for near (this) and **a-** for far (that). The same split gives he/she/they.'),
		table(
			['', 'near (this)', 'far (that)'],
			[
				['thing', 'idu', 'adu'],
				['man', 'ivnu', 'avnu'],
				['woman', 'ivLu', 'avLu'],
				['respectful / plural', 'ivru', 'avru'],
				['here / there', 'illi', 'alli']
			],
			[1, 2]
		),
		para('There’s no separate word for “he” — {{avnu}} is literally “that man”. Use {{avru}} (respectful) for anyone older or senior; using {{avnu}} for your boss would be rude.'),
		tip('In careful speech: avanu, avaLu, avaru. In everyday Bengaluru speech the middle vowel drops: avnu, avLu, avru.'),
		h('alla: “is not”'),
		para('To deny an identity (“this is not X”), add {{alla}} at the end. Compare {{illa}}, which means “there isn’t / doesn’t exist” — you’ll meet it properly in the next unit.'),
		ex(p('idu nanna pustaka alla', 'This is not my book'), p('avnu nanna aNNa alla, nanna sneehita', 'He’s not my brother, he’s my friend')),
		h('Whose? Mine!'),
		para('{{yaaru}} = who; {{yaara}} = whose. “Mine, yours” are formed with -du: {{nannadu}}, {{ninnadu}}, {{nimmadu}}, {{avradu}}.'),
		ex(p('idu yaara chiila?', 'Whose bag is this?'), p('adu nannadu', 'That’s mine'))
	],
	dialogue: dialogue(
		'Lost and found',
		'At the office, a colleague picks up a bag.',
		line('Kiran', 'idu yaara chiila?', 'Whose bag is this?'),
		you('adu nannadu alla.', 'That’s not mine.', ['adu nannadu illa.', 'idu yaaru?']),
		line('Kiran', 'avru yaaru? avradaa?', 'Who is that? Is it theirs?'),
		you('avru nanna myaaneejar. adu avradu irabahudu.', 'That’s my myaaneejar. It might be theirs.', ['avnu nanna myaaneejar.', 'avru nanna chiila.']),
		line('Kiran', 'sari, keeLtiini.', 'OK, I’ll ask.')
	),
	lessons: [
		{
			id: 'this-that-1',
			title: 'idu, adu, illi, alli',
			vocab: [
				w('idu', 'this (thing)', 'pron'),
				w('adu', 'that; it', 'pron'),
				w('illi', 'here', 'adv'),
				w('alli', 'there', 'adv'),
				w('pustaka', 'book', 'noun'),
				w('chiila', 'bag', 'noun'),
				w('foonu', 'phone', 'noun'),
				w('kurchi', 'chair', 'noun'),
				w('baagilu', 'door', 'noun'),
				w('kaaru', 'car', 'noun'),
				w('alla', 'is not (identity)', 'particle')
			],
			exercises: [
				meaning(p('idu pustaka', 'This is a book'), ['That is a book', 'Here is a book', 'Is this a book?']),
				choose(p('adu nanna kaaru', 'That is my car'), ['idu nanna kaaru', 'adu nimma kaaru', 'alli nanna kaaru']),
				build(p('idu nanna foonu', 'This is my phone'), ['adu', 'nimma']),
				build(p('idu nanna foonu alla', 'This is not my phone'), ['illa', 'adu']),
				transform('Make it negative', p('adu nimma chiila', 'That is your bag'), p('adu nimma chiila alla', 'That is not your bag'), ['adu nimma chiila illa', 'adu alla nimma chiila'], {
					explain: 'Denying identity (“is not X”) uses alla at the end.'
				}),
				fill('idu eenu? — ___ kurchi', 'idu', ['idu', 'illi', 'eenu'], '“What is this?” — “This is a chair.”'),
				match(p('illi', 'here'), p('alli', 'there'), p('idu', 'this'), p('adu', 'that')),
				listen(p('baagilu alli', 'The door is there'), ['The door is here', 'That is a door', 'Is that a door?']),
				say(p('idu eenu?', 'What is this?')),
				translate(p('idu nanna pustaka alla', 'This is not my book')),
				speak(p('adu nanna chiila alla', 'That is not my bag')),
				speak(p('idu eenu?', 'What is this?'))
			]
		},
		{
			id: 'this-that-2',
			title: 'Who and whose',
			vocab: [
				w('yaaru', 'who', 'question'),
				w('yaara', 'whose', 'question'),
				w('ivnu / avnu', 'this man / that man (he)', 'pron'),
				w('ivLu / avLu', 'this woman / that woman (she)', 'pron'),
				w('ivru / avru', 'this / that person (respectful); they', 'pron'),
				w('nannadu', 'mine', 'pron'),
				w('nimmadu', 'yours (polite)', 'pron'),
				w('sneehita', 'friend (m)', 'noun'),
				w('sneehite', 'friend (f)', 'noun'),
				w('aNNa', 'elder brother', 'noun'),
				w('tangi', 'younger sister', 'noun'),
				w('tamma', 'younger brother', 'noun')
			],
			exercises: [
				meaning(p('avru yaaru?', 'Who is that (person)?'), ['Where are they?', 'Whose is that?', 'What is that?']),
				choose(p('avru nanna appa', 'That is my father'), ['avnu nanna appa', 'avLu nanna appa', 'adu nanna appa'], {
					explain: 'For your father (an elder) use respectful avru, even though it’s one person.'
				}),
				choose(p('ivLu nanna tangi', 'This is my younger sister'), ['ivnu nanna tangi', 'avru nanna tangi', 'ivLu nanna tamma']),
				build(p('idu yaara chiila?', 'Whose bag is this?'), ['yaaru', 'nanna']),
				fill('idu ___ pustaka?', 'yaara', ['yaara', 'yaaru', 'eenu'], 'Whose book is this?'),
				fill('adu ___, nimmadalla', 'nannadu', ['nannadu', 'nanna', 'naanu'], 'That’s mine, not yours.', {
					explain: '“Mine” as a standalone word is nannadu.'
				}),
				transform('Make it negative', p('avnu nanna aNNa', 'He is my elder brother'), p('avnu nanna aNNa alla', 'He is not my elder brother'), ['avnu nanna aNNa illa', 'avnu alla aNNa']),
				match(p('aNNa', 'elder brother'), p('tamma', 'younger brother'), p('akka', 'elder sister'), p('tangi', 'younger sister')),
				say(p('avru yaaru?', 'Who is that?')),
				translate(p('ivnu nanna sneehita', 'This is my friend', { altEn: ['he is my friend', 'this guy is my friend'] })),
				speak(p('idu yaara foonu?', 'Whose phone is this?')),
				speak(p('avLu nanna sneehite', 'She is my friend'))
			]
		}
	]
};

export const beingHaving: Unit = {
	id: 'being-having',
	title: 'Being, having, where things are',
	subtitle: 'iru “be (somewhere)”, ide / illa, “I have” with hatra and the dative',
	sources: [
		{ resource: 'schiffman', where: 'Ch. 4, existential iru' },
		{ resource: 'sridhar', where: '§1.2.1.2 existential and possessive sentences' },
		{ resource: 'kannada-kali', where: 'Lesson 4' }
	],
	notes: [
		h('iru: to be (located), to exist'),
		para('“Is” for *location* and *existence* uses the verb iru. Its present forms are irregular and extremely frequent — learn them now.'),
		table(
			['person', 'spoken', 'formal'],
			[
				['naanu (I)', 'iddiini', 'iddeene'],
				['niinu (you)', 'iddiiya', 'iddiiye'],
				['avnu (he)', 'idaane', 'iddaane'],
				['avLu (she)', 'idaaLe', 'iddaaLe'],
				['adu (it)', 'ide', 'ide'],
				['naavu (we)', 'iddiivi', 'iddeeve'],
				['niivu (you, polite)', 'iddiiri', 'iddiiri'],
				['avru (they)', 'idaare', 'iddaare']
			],
			[1, 2]
		),
		ex(p('naanu maneli iddiini', 'I am at home'), p('appa aafiisalli idaare', 'Dad is at the office'), p('kaafi ide', 'There is coffee')),
		h('illa: there isn’t'),
		para('The negative of every one of these is simply {{illa}} — no person ending. {{naanu maneli illa}}: “I’m not at home”.'),
		table(['', 'is (location / existence)', 'is (identity)'], [['positive', 'ide, iddiini…', '(nothing)'], ['negative', 'illa', 'alla']], [], 'The most important contrast in Kannada negation'),
		ex(p('haalu illa', 'There’s no milk'), p('idu haalu alla, mosaru', 'This isn’t milk, it’s curd')),
		h('Having things'),
		para('Kannada has no verb “have”. For objects, say “near me there is”: {{nanna hatra}} + ide. For family and relationships, use the dative “to me there is”: {{nange}} + iru.'),
		ex(
			p('nanna hatra kaaru ide', 'I have a car', { lit: 'my near car is' }),
			p('nanna hatra duDDu illa', 'I don’t have money'),
			p('nange obba aNNa idaane', 'I have an elder brother', { lit: 'to-me one(person) elder-brother is' }),
			p('nimge makkaLu idaara?', 'Do you have children?')
		),
		tip('Counting people: {{obba}} (one man), {{obLu}} (one woman), {{ibbaru}} (two people), {{muuru jana}} (three people).')
	],
	dialogue: dialogue(
		'Is Dad home?',
		'You phone a friend’s house; their younger sister answers.',
		line('Tangi', 'haloo?', 'Hello?'),
		you('namaskaara. naviin idaanaa?', 'Hello. Is Naveen there?', ['naviin idaane.', 'naviin allaa?']),
		line('Tangi', 'illa, avnu maneli illa. aafiisalli idaane.', 'No, he isn’t home. He’s at the office.'),
		you('sari. nimma appa idaaraa?', 'OK. Is your father there?', ['nimma appa alla?', 'nimma appa idaane?']),
		line('Tangi', 'idaare, ondu nimiSha.', 'He is, one minute.')
	),
	lessons: [
		{
			id: 'being-having-1',
			title: 'Where is it?',
			vocab: [
				w('iddiini', 'I am (somewhere)', 'verb', { formal: 'iddeene' }),
				w('ide', 'it is / there is', 'verb'),
				w('illa', 'is not there; there isn’t', 'particle'),
				w('mane', 'house; home', 'noun'),
				w('maneli', 'at home', 'phrase', { formal: 'maneyalli' }),
				w('aafiisalli', 'at the office', 'phrase'),
				w('hattira', 'near', 'postp', { alt: ['hatra'] }),
				w('duura', 'far', 'adv'),
				w('toilet elli ide?', 'Where is the toilet?', 'phrase'),
				w('haalu', 'milk', 'noun'),
				w('mosaru', 'curd / yoghurt', 'noun')
			],
			exercises: [
				choose(p('naanu maneli iddiini', 'I am at home'), ['naanu mane', 'naanu maneli ide', 'naanu maneli illa']),
				fill('avnu aafiisalli ___', 'idaane', ['idaane', 'iddiini', 'ide'], 'He is at the office.'),
				fill('naavu bengaLuuralli ___', 'iddiivi', ['iddiivi', 'idaare', 'iddiini'], 'We are in Bengaluru.'),
				fill('kaafi ___?', 'ideyaa', ['ideyaa', 'iddiiraa', 'allaa'], 'Is there coffee?', { explain: 'Question of ide → ideyaa (also idyaa in fast speech).' }),
				transform('Make it negative', p('naanu maneli iddiini', 'I am at home'), p('naanu maneli illa', 'I am not at home'), ['naanu maneli alla', 'naanu maneli illiini'], {
					explain: 'Negative of location/existence is illa, whatever the person.'
				}),
				transform('Make it negative', p('haalu ide', 'There is milk'), p('haalu illa', 'There is no milk'), ['haalu alla', 'haalu ide illa']),
				choose(p('idu haalu alla', 'This isn’t milk (it’s something else)'), ['idu haalu illa', 'haalu illa', 'idu haalu ide'], {
					explain: 'Identity → alla. (haalu illa would mean there’s no milk at all.)'
				}),
				build(p('toilet elli ide?', 'Where is the toilet?'), ['illa', 'yaaru']),
				say(p('appa maneli illa', 'Dad isn’t at home')),
				listen(p('angaDi hattira ide', 'The shop is near'), ['The shop is far', 'There is no shop', 'Where is the shop?']),
				speak(p('naanu aafiisalli iddiini', 'I’m at the office')),
				speak(p('toilet elli ide?', 'Where is the toilet?'))
			]
		},
		{
			id: 'being-having-2',
			title: 'I have…',
			vocab: [
				w('nanna hatra', 'with me; I have (things)', 'phrase'),
				w('duDDu', 'money', 'noun'),
				w('nange', 'to me (dative of naanu)', 'pron', { formal: 'nanage' }),
				w('nimge', 'to you (polite)', 'pron', { formal: 'nimage' }),
				w('obba', 'one (man)', 'num'),
				w('obLu', 'one (woman)', 'num'),
				w('ibbaru', 'two (people)', 'num'),
				w('makkaLu', 'children', 'noun'),
				w('maga', 'son', 'noun'),
				w('magaLu', 'daughter', 'noun'),
				w('samaya', 'time', 'noun')
			],
			exercises: [
				choose(p('nanna hatra kaaru ide', 'I have a car'), ['naanu kaaru ide', 'nange kaaru iddiini', 'nanna kaaru alla']),
				choose(p('nange obba tamma idaane', 'I have a younger brother'), ['nanna hatra obba tamma ide', 'naanu obba tamma', 'nange obba tamma ide'], {
					explain: 'Relatives: dative nange + iru agreeing with the person (idaane for a man).'
				}),
				build(p('nanna hatra duDDu illa', 'I don’t have money'), ['nange', 'alla']),
				build(p('nange ibbaru makkaLu idaare', 'I have two children'), ['obba', 'ide']),
				fill('nimge makkaLu ___?', 'idaaraa', ['idaaraa', 'ideyaa', 'allaa'], 'Do you have children?'),
				fill('nange obLu ___ idaaLe', 'magaLu', ['magaLu', 'maga', 'makkaLu'], 'I have one daughter.'),
				transform('Make it negative', p('nanna hatra foonu ide', 'I have a phone'), p('nanna hatra foonu illa', 'I don’t have a phone'), ['nanna hatra foonu alla', 'nanna hatra illa foonu']),
				meaning(p('nange samaya illa', 'I don’t have time'), ['I have time', 'There is no clock', 'It is not time']),
				say(p('nimma hatra chillare ideyaa?', 'Do you have change?', { alt: ['nimma hatra chillare idyaa?'] })),
				speak(p('nange obba aNNa idaane', 'I have an elder brother')),
				speak(p('nanna hatra duDDu illa', 'I don’t have money')),
				translate(p('nimma hatra pen ideyaa?', 'Do you have a pen?'))
			]
		}
	]
};

export const shopping: Unit = {
	id: 'shopping',
	title: 'Numbers, money & shopping',
	subtitle: 'Counting, eShTu? “how much?”, and polite requests with -i',
	sources: [
		{ resource: 'kannada-kali', where: 'Lesson 6, numbers' },
		{ resource: 'kannadagottilla', where: 'Shopping & bargaining' },
		{ resource: 'sridhar', where: '§2.1.6 numerals' }
	],
	notes: [
		h('1 to 10'),
		table(
			['', '', ''],
			[
				['1 ondu', '2 eraDu', '3 muuru'],
				['4 naalku', '5 aidu', '6 aaru'],
				['7 eeLu', '8 enTu', '9 ombattu'],
				['10 hattu', '20 ippattu', '100 nuuru']
			],
			[0, 1, 2]
		),
		para('Tens: 20 {{ippattu}}, 30 {{muuvattu}}, 40 {{nalavattu}}, 50 {{aivattu}}, 60 {{aravattu}}, 70 {{eppattu}}, 80 {{embattu}}, 90 {{tombattu}}. To add units, drop the final -u: {{ippattu}} + {{ondu}} → {{ippattondu}} (21). Before a consonant keep -t: {{ippatnaalku}} (24).'),
		tip('Prices above 100 are often said in English (“two-fifty”), but every vendor understands {{innuura aivattu}}. The Numbers drill gives unlimited practice.'),
		h('How much?'),
		ex(p('idu eShTu?', 'How much is this?'), p('kejige eShTu?', 'How much per kilo?'), p('eShTu aaytu?', 'How much did it come to?', { lit: 'how-much became' })),
		h('Asking politely: the -i form'),
		para('The polite command ends in -i: {{koDi}} (please give), {{heeLi}} (please tell), {{banni}} (please come). Add {{swalpa}} (a little) to soften further — it’s used the way English uses “please”.'),
		ex(p('ondu kaafi koDi', 'One coffee, please'), p('swalpa kammi maaDi', 'Please reduce it a bit', { lit: 'little less do' }))
	],
	dialogue: dialogue(
		'At the vegetable stall',
		'KR Market, morning. You want tomatoes and onions.',
		line('Vendor', 'eenu beeku, saar?', 'What do you need, sir?'),
		you('eraDu keji TomyaaTo koDi.', 'Give me two kilos of tomatoes, please.', ['eraDu keji TomyaaTo beeDa.', 'eraDu TomyaaTo eShTu?']),
		line('Vendor', 'sari. innu eenu?', 'OK. What else?'),
		you('iiruLLi kejige eShTu?', 'How much is onion per kilo?', ['iiruLLi eShTu aaytu?', 'iiruLLi kejige koDi?']),
		line('Vendor', 'nalavattu ruupaayi.', 'Forty rupees.'),
		you('tumba jaasti. swalpa kammi maaDi.', 'That’s too much. Reduce it a little.', ['tumba kammi. swalpa jaasti maaDi.', 'sari, nalavattu beeDa.']),
		line('Vendor', 'sari, muuvattaidu koDi.', 'OK, give thirty-five.'),
		you('ondu keji koDi. eShTu aaytu?', 'Give one kilo. How much is it in total?', ['ondu keji beeku. eShTu?', 'eraDu keji eShTu aaytu?']),
		line('Vendor', 'nuura aivatteeLu ruupaayi.', '157 rupees.')
	),
	lessons: [
		{
			id: 'shopping-1',
			title: 'Numbers 1–20',
			vocab: [
				w('ondu', 'one', 'num'),
				w('eraDu', 'two', 'num'),
				w('muuru', 'three', 'num'),
				w('naalku', 'four', 'num'),
				w('aidu', 'five', 'num'),
				w('aaru', 'six', 'num'),
				w('eeLu', 'seven', 'num'),
				w('enTu', 'eight', 'num'),
				w('ombattu', 'nine', 'num'),
				w('hattu', 'ten', 'num'),
				w('ippattu', 'twenty', 'num'),
				w('nuuru', 'hundred', 'num')
			],
			exercises: [
				match(p('ondu', '1'), p('eraDu', '2'), p('muuru', '3'), p('naalku', '4'), p('aidu', '5')),
				match(p('aaru', '6'), p('eeLu', '7'), p('enTu', '8'), p('ombattu', '9'), p('hattu', '10')),
				listen(p('eeLu', '7'), ['6', '8', '2']),
				listen(p('enTu', '8'), ['9', '6', '3']),
				listen(p('hannondu', '11'), ['12', '21', '10']),
				listen(p('hadinaidu', '15'), ['50', '5', '16']),
				say(p('aidu', '5')),
				say(p('hanneraDu', '12')),
				say(p('ippattu', '20')),
				dictate(p('ombattu', '9')),
				speak(p('ondu, eraDu, muuru, naalku, aidu', '1, 2, 3, 4, 5')),
				speak(p('aaru, eeLu, enTu, ombattu, hattu', '6, 7, 8, 9, 10'))
			]
		},
		{
			id: 'shopping-2',
			title: 'How much is it?',
			vocab: [
				w('eShTu?', 'how much? how many?', 'question'),
				w('ruupaayi', 'rupee(s)', 'noun'),
				w('koDi', 'please give', 'verb'),
				w('kammi', 'less', 'adj'),
				w('jaasti', 'more; too much', 'adj'),
				w('kammi maaDi', 'please reduce (the price)', 'phrase'),
				w('keji', 'kilo', 'noun'),
				w('tarakaari', 'vegetables', 'noun'),
				w('haNNu', 'fruit', 'noun'),
				w('chillare', 'change (coins)', 'noun'),
				w('saaku', 'enough', 'phrase'),
				w('aaytu', 'done; it came to', 'verb')
			],
			exercises: [
				meaning(p('idu eShTu?', 'How much is this?'), ['What is this?', 'Is this enough?', 'Give this']),
				choose(p('ondu kaafi koDi', 'One coffee, please'), ['ondu kaafi beeDa', 'ondu kaafi eShTu?', 'eraDu kaafi koDi']),
				build(p('swalpa kammi maaDi', 'Please reduce it a bit'), ['jaasti', 'koDi']),
				build(p('eraDu keji tarakaari koDi', 'Give two kilos of vegetables'), ['ondu', 'eShTu']),
				fill('tumba ___! kammi maaDi', 'jaasti', ['jaasti', 'kammi', 'saaku'], 'Too much! Reduce it.'),
				fill('ondu keji ___ eShTu?', 'haNNu', ['haNNu', 'koDi', 'kammi'], 'How much is a kilo of fruit?'),
				listen(p('aivattu ruupaayi', '50 rupees'), ['15 rupees', '5 rupees', '500 rupees']),
				listen(p('muuvattu ruupaayi', '30 rupees'), ['13 rupees', '3 rupees', '40 rupees']),
				meaning(p('saaku', 'enough'), ['more', 'less', 'how much?']),
				say(p('eShTu aaytu?', 'How much did it come to?')),
				speak(p('idu eShTu?', 'How much is this?')),
				speak(p('tumba jaasti, swalpa kammi maaDi', 'Too much, reduce it a little'))
			]
		}
	],
	drills: ['numbers']
};
