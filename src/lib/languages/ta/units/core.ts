import type { Unit } from '#lib/core/types.ts';
import {
	build, choose, dialogue, dictate, ex, fill, h, line, list, listen, match, meaning, p, para, say, speak, table, tip, transform, translate, w, you
} from '#lib/core/authoring.ts';

export const presentTense: Unit = {
	id: 'present',
	title: 'Present tense',
	subtitle: '“I go / I’m going / I’ll go”: stem + R + person ending',
	sources: [
		{ resource: 'schiffman-ta', where: 'Ch. 5, present tense' },
		{ resource: 'asher', where: '§2.1.3.1 tense' }
	],
	notes: [
		h('One form, three uses'),
		para('The spoken present covers habits (“I go every day”), now (“I’m going”) and the near future (“I’ll go tomorrow”). Time words decide.'),
		ex(p('naan dhinamum aafiiSukku pooReen', 'I go to the office every day'), p('naaLaikku chennaikku pooReen', 'I’m going to Chennai tomorrow')),
		h('How it’s built'),
		para('Stem + **R** (ற) + person ending. A few verbs, like {{vaa}} (come) and {{iru}} (be), skip the R.'),
		table(
			['subject', 'ending', 'poo (go)', 'paNNu (do)', 'vaa (come)'],
			[
				['naan', '-een', 'pooReen', 'paNReen', 'vareen'],
				['nii', '-a', 'pooRa', 'paNRa', 'vara'],
				['avan', '-aan', 'pooRaan', 'paNRaan', 'varaan'],
				['ava', '-aa', 'pooRaa', 'paNRaa', 'varaa'],
				['adhu', '-dhu', 'poogudhu', 'paNNudhu', 'varudhu'],
				['naanga', '-oom', 'pooRoom', 'paNRoom', 'varoom'],
				['niinga', '-iinga', 'pooRiinga', 'paNRiinga', 'variinga'],
				['avanga', '-aanga', 'pooRaanga', 'paNRaanga', 'varaanga']
			],
			[1, 2, 3, 4]
		),
		tip('Written Tamil uses -kiR-/-giR-: poogiReen, varugiReen. You’ll read these on signs and in newspapers.'),
		para('Pronouns are often dropped: {{naaLaikku vareen}} — “I’ll come tomorrow”. The verb comes last.')
	],
	dialogue: dialogue(
		'Weekend plans',
		'Two colleagues chat on Friday.',
		line('Divya', 'naaLaikku enna paNRa?', 'What are you doing tomorrow?'),
		you('naaLaikku mahaabalipuram pooReen.', 'Tomorrow I’m going to Mahabalipuram.', ['neetthu mahaabalipuram pooReen.', 'naaLaikku mahaabalipuram pooRaan.']),
		line('Divya', 'baSla pooRiyaa?', 'Are you going by bus?'),
		you('illa, kaarla pooReen. nii?', 'No, I’m going by car. You?', ['illa, kaarla pooRa. nii?', 'aamaa, kaarla pooRaanga.']),
		line('Divya', 'naan viiTla irukkeen. ammaa varaanga.', 'I’ll stay home. Mum is coming.')
	),
	lessons: [
		{
			id: 'present-1',
			title: 'I go, you come',
			vocab: [
				w('pooReen', 'I go / I’m going', 'verb', { formal: 'poogiReen' }),
				w('vareen', 'I come / I’m coming', 'verb', { formal: 'varugiReen' }),
				w('paNReen', 'I do', 'verb', { formal: 'seygiReen' }),
				w('naaLaikku', 'tomorrow', 'adv', { formal: 'naaLai' }),
				w('innikku', 'today', 'adv', { formal: 'inRu' }),
				w('dhinamum', 'every day', 'adv'),
				w('veela', 'work; job', 'noun', { formal: 'veelai' }),
				w('enna paNRiinga?', 'What do you do? (polite)', 'phrase'),
				w('eppoo', 'when', 'question', { formal: 'eppoodhu' })
			],
			exercises: [
				choose(p('naan naaLaikku pooReen', 'I’m going tomorrow'), ['naan naaLaikku pooRaan', 'nii naaLaikku pooReen', 'naan naaLaikku pooRiinga']),
				choose(p('avan varaan', 'He’s coming'), ['avan varaa', 'avan vareen', 'avan varudhu']),
				fill('ava innikku ___', 'varaa', ['varaa', 'varaan', 'vareen'], 'She’s coming today.'),
				fill('naanga dhinamum veela ___', 'paNRoom', ['paNRoom', 'paNReen', 'paNRaanga'], 'We work every day.'),
				fill('niinga eppoo ___?', 'variinga', ['variinga', 'vara', 'varaanga'], 'When are you coming? (polite)'),
				build(p('naan naaLaikku aafiiSukku pooReen', 'I’ll go to the office tomorrow'), ['pooRaan', 'neetthu']),
				build(p('niinga enna veela paNRiinga?', 'What work do you do?'), ['paNReen', 'yaaru']),
				transform('Change the subject to avanga', p('naan naaLaikku vareen', 'I’ll come tomorrow'), p('avanga naaLaikku varaanga', 'They’ll come tomorrow'), ['avanga naaLaikku vareen', 'avanga naaLaikku varaan']),
				transform('Change the subject to niinga', p('avan enga pooRaan?', 'Where is he going?'), p('niinga enga pooRiinga?', 'Where are you going?'), ['niinga enga pooRaan?', 'niinga enga pooRa?']),
				listen(p('innikku vareen', 'I’ll come today'), ['I came today', 'He’ll come today', 'I’ll come tomorrow']),
				say(p('naan naaLaikku vareen', 'I will come tomorrow', { alt: ['naaLaikku vareen'] })),
				speak(p('niinga enga pooRiinga?', 'Where are you going?'))
			]
		},
		{
			id: 'present-2',
			title: 'Daily routine',
			vocab: [
				w('saapDuReen', 'I eat', 'verb', { formal: 'saappiDugiReen' }),
				w('kuDikkuReen', 'I drink', 'verb', { formal: 'kuDikkiReen' }),
				w('thuunguReen', 'I sleep', 'verb'),
				w('peesuReen', 'I speak', 'verb'),
				w('kaalaila', 'in the morning', 'adv', { formal: 'kaalaiyil' }),
				w('raatthiri', 'at night', 'adv'),
				w('maNikku', 'at … o’clock', 'phrase'),
				w('Tifan', 'breakfast; light meal', 'noun'),
				w('eppavum', 'always', 'adv'),
				w('sila samayam', 'sometimes', 'adv')
			],
			exercises: [
				choose(p('naan kaalaila aaRu maNikku ezhundhiruppeen', 'I get up at six in the morning'), ['naan raatthiri aaRu maNikku ezhundhiruppeen', 'naan kaalaila eezhu maNikku ezhundhiruppeen', 'avan kaalaila aaRu maNikku ezhundhiruppaan']),
				fill('avanga raatthiri patthu maNikku ___', 'thuunguRaanga', ['thuunguRaanga', 'thuunguReen', 'thuungudhu'], 'They sleep at 10 at night.'),
				fill('baS ombadhu maNikku ___', 'varudhu', ['varudhu', 'varaan', 'vareen'], 'The bus comes at nine.', { explain: 'Things (adhu) take -dhu: varudhu.' }),
				build(p('naan dhinamum kaalaila kaapi kuDikkuReen', 'I drink coffee every morning'), ['kuDikkuRaan', 'raatthiri']),
				build(p('niinga thamizh peesuviingaLaa?', 'Do you speak Tamil?'), ['peesuReen', 'enna'], {
					explain: 'For abilities/habits people often use the future: peesuviingaLaa? “will you speak?”.'
				}),
				transform('Make it a question', p('niinga Tifan saapDuRiinga', 'You eat breakfast'), p('niinga Tifan saapDuRiingaLaa?', 'Do you eat breakfast?'), ['niinga Tifan saapDuRiinga enna?', 'Tifan niinga saapDuRaa?'], {
					explain: 'Polite -iinga + -aa becomes -iingaLaa.'
				}),
				meaning(p('naan sila samayam thamizh peesuReen', 'I sometimes speak Tamil'), ['I always speak Tamil', 'I never speak Tamil', 'I will speak Tamil tomorrow']),
				match(p('saapDuReen', 'I eat'), p('kuDikkuReen', 'I drink'), p('thuunguReen', 'I sleep'), p('peesuReen', 'I speak')),
				translate(p('ava eppavum kaapi kuDikkuRaa', 'She always drinks coffee')),
				say(p('naan konjam konjam thamizh peesuReen', 'I speak a little Tamil')),
				speak(p('naan dhinamum kaalaila kaapi kuDikkuReen', 'I drink coffee every morning')),
				dictate(p('avanga naaLaikku varaanga', 'They’re coming tomorrow'))
			]
		}
	],
	drills: ['conjugation']
};

export const pastTense: Unit = {
	id: 'past',
	title: 'Past tense',
	subtitle: 'Past stems, the everyday irregulars, and “saapTiingaLaa?”',
	sources: [{ resource: 'schiffman-ta', where: 'Ch. 5, past tense and verb classes' }, { resource: 'asher', where: '§2.1.3.1' }],
	notes: [
		h('Past stem + the same endings'),
		para('The person endings are the ones you know from the present. What changes is the stem — and Tamil past stems must be learned with each verb.'),
		table(
			['verb', 'meaning', 'past stem', 'I …-ed', 'it …-ed'],
			[
				['vaa', 'come', 'vandh-', 'vandheen', 'vandhuchchu'],
				['poo', 'go', 'poon-', 'pooneen', 'poochchu'],
				['paNNu', 'do', 'paNNin-', 'paNNineen', 'paNNuchchu'],
				['saapDu', 'eat', 'saapT-', 'saapTeen', 'saapTuchchu'],
				['paaru', 'see', 'paatth-', 'paattheen', 'paatthuchchu'],
				['kuDi', 'drink', 'kuDichch-', 'kuDichcheen', '—'],
				['sollu', 'say', 'sonn-', 'sonneen', 'sonnuchchu'],
				['kuDu', 'give', 'kuDutth-', 'kuDuttheen', '—'],
				['iru', 'be', 'irundh-', 'irundheen', 'irundhuchchu']
			],
			[0, 2, 3, 4]
		),
		h('The most useful past forms'),
		ex(
			p('saapTiingaLaa?', 'Have you eaten?', { note: 'A standard friendly greeting, like Kannada uuTa aaytaa?' }),
			p('enna aachchu?', 'What happened?'),
			p('sari, aachchu', 'OK, done'),
			p('maRandhuTTeen', 'I forgot')
		),
		tip('Written past: vandheen, vandhaay, vandhaan, vandhaaL, vandhaargaL — mostly the same stems, longer endings.')
	],
	dialogue: dialogue(
		'Monday morning',
		'A colleague asks about your weekend.',
		line('Suresh', 'saniyum nyaayiRum enna paNNiinga?', 'What did you do on Saturday and Sunday?'),
		you('naan madhuraikku pooneen.', 'I went to Madurai.', ['naan madhuraikku pooReen.', 'naan madhuraileerundhu pooneen.']),
		line('Suresh', 'oo! kooyil paatthiingaLaa?', 'Oh! Did you see the temple?'),
		you('aamaa, paattheen. romba azhagaa irundhuchchu.', 'Yes, I saw it. It was very beautiful.', ['aamaa, paakkuReen. romba azhagaa irukku.', 'aamaa, paatthaan. romba azhagu.']),
		line('Suresh', 'yaar koooDa pooniinga?', 'Who did you go with?'),
		you('en frenDs koooDa pooneen. Treyinla poonoom.', 'I went with my friends. We went by train.', ['en frenDs koooDa poonaanga.', 'en frenDSukku pooneen.'])
	),
	lessons: [
		{
			id: 'past-1',
			title: 'I went, I came, I ate',
			vocab: [
				w('pooneen', 'I went', 'verb'),
				w('vandheen', 'I came', 'verb'),
				w('saapTeen', 'I ate', 'verb', { formal: 'saappiTTeen' }),
				w('paNNineen', 'I did', 'verb', { formal: 'seydheen' }),
				w('paattheen', 'I saw', 'verb', { formal: 'paarttheen' }),
				w('neetthu', 'yesterday', 'adv', { formal: 'neeRRu' }),
				w('poona vaaram', 'last week', 'phrase'),
				w('enna aachchu?', 'what happened?', 'phrase', { formal: 'enna aayiRRu?' }),
				w('saapTiingaLaa?', 'have you eaten? (polite)', 'phrase', { formal: 'saappiTTiirgaLaa?' })
			],
			exercises: [
				choose(p('naan neetthu aafiiSukku pooneen', 'I went to the office yesterday'), ['naan neetthu aafiiSukku pooReen', 'naan neetthu aafiiSukku poonaan', 'naan naaLaikku aafiiSukku pooneen']),
				choose(p('avanga neetthu vandhaanga', 'They came yesterday'), ['avanga neetthu varaanga', 'avanga neetthu vandhaan', 'avanga neetthu vandheen']),
				fill('ava dhoosa ___', 'saapTaa', ['saapTaa', 'saapTaan', 'saapDuRaa'], 'She ate dosa.'),
				fill('naanga paDam ___', 'paatthoom', ['paatthoom', 'paattheen', 'paakkuRoom'], 'We watched a film.'),
				fill('niinga eppoo ___?', 'vandhiinga', ['vandhiinga', 'vandheen', 'variinga'], 'When did you come?'),
				transform('Put it in the past', p('naan chennaikku pooReen', 'I’m going to Chennai'), p('naan chennaikku pooneen', 'I went to Chennai'), ['naan chennaikku poogineen', 'naan chennaikku poonaan'], {
					explain: 'poo → past stem poon-.'
				}),
				transform('Put it in the past', p('avan veela paNRaan', 'He works'), p('avan veela paNNinaan', 'He worked'), ['avan veela paNNineen', 'avan veela paNNudhu']),
				transform('Put it in the past', p('ava varaa', 'She’s coming'), p('ava vandhaa', 'She came'), ['ava varundhaa', 'ava vandhaan']),
				build(p('naan neetthu raatthiri dhoosa saapTeen', 'I ate dosa last night'), ['saapDuReen', 'naaLaikku']),
				listen(p('enna aachchu?', 'What happened?'), ['What is this?', 'How much was it?', 'Did you eat?']),
				speak(p('saapTiingaLaa?', 'Have you eaten?')),
				speak(p('naan poona vaaram chennaikku vandheen', 'I came to Chennai last week'))
			]
		},
		{
			id: 'past-2',
			title: 'Said, gave, forgot',
			vocab: [
				w('sonneen', 'I said / told', 'verb'),
				w('kuDuttheen', 'I gave', 'verb', { formal: 'koDuttheen' }),
				w('keeTTeen', 'I asked', 'verb'),
				w('maRandhuTTeen', 'I forgot', 'phrase'),
				w('kaaNaama pooyiDuchchu', 'it got lost', 'phrase'),
				w('irundheen', 'I was (somewhere)', 'verb'),
				w('irundhuchchu', 'it was', 'verb', { formal: 'irundhadhu' }),
				w('nallaa irundhuchchu', 'it was good', 'phrase'),
				w('mazha peydhuchchu', 'it rained', 'phrase')
			],
			exercises: [
				choose(p('naan avangaLukku kaasu kuDuttheen', 'I gave them money'), ['naan avangaLukku kaasu kuDukkuReen', 'naan avanga kaasu kuDuttheen', 'naan avangaLukku kaasu kuDutthaan'], {
					explain: 'The receiver takes the dative -kku.'
				}),
				choose(p('en foon kaaNaama pooyiDuchchu', 'My phone got lost'), ['en foon kaaNaama pooneen', 'en foon pooyiDuchchu illa', 'en foon kaaNaama pooRudhu']),
				fill('mannichchiDunga, naan ___', 'maRandhuTTeen', ['maRandhuTTeen', 'maRakkuReen', 'maRandhaan'], 'Sorry, I forgot.'),
				fill('neetthu naan viiTla ___', 'irundheen', ['irundheen', 'irukkeen', 'irundhuchchu'], 'Yesterday I was at home.'),
				fill('saappaaDu romba nallaa ___', 'irundhuchchu', ['irundhuchchu', 'irukku', 'irundheen'], 'The food was very good.'),
				transform('Put it in the past', p('avan enakku solRaan', 'He tells me'), p('avan enakku sonnaan', 'He told me'), ['avan enakku sonneen', 'avan enakku solliyaan']),
				transform('Put it in the past', p('naanga baSla pooRoom', 'We go by bus'), p('naanga baSla poonoom', 'We went by bus'), ['naanga baSla pooReem', 'naanga baSla poonaanga']),
				match(p('sonneen', 'I said'), p('kuDuttheen', 'I gave'), p('keeTTeen', 'I asked'), p('irundheen', 'I was')),
				translate(p('naan saavi viiTla viTTuTTeen', 'I left the key at home', { altEn: ['I left the keys at home'] })),
				speak(p('mannichchiDunga, maRandhuTTeen', 'Sorry, I forgot')),
				dictate(p('ava sonnaa', 'She said'))
			]
		}
	],
	drills: ['conjugation', 'tense-shift']
};

export const futureNegation: Unit = {
	id: 'future-negation',
	title: 'Will, won’t, didn’t',
	subtitle: 'The future, -la for “didn’t / not now”, maaTTeen for “won’t”',
	sources: [{ resource: 'schiffman-ta', where: 'Ch. 6, negation' }, { resource: 'asher', where: '§1.11 negation' }],
	notes: [
		h('The future'),
		para('Future stem + the usual endings: {{varuveen}} (I will come), {{pooveen}} (I will go), {{paappeen}} (I will see). For things: {{varum}}, {{poogum}}, {{irukkum}}. In conversation the present often stands in; the future sounds firmer, or describes habits and general truths.'),
		ex(p('naan kaNDippaa varuveen', 'I’ll definitely come'), p('baS anju maNikku varum', 'The bus comes at five (as a rule)')),
		h('Three negatives'),
		table(
			['form', 'meaning', 'example'],
			[
				['infinitive + la', 'didn’t / isn’t (now)', 'naan varala — I didn’t come / I’m not coming'],
				['infinitive + maaTTeen…', 'won’t / don’t (habitually)', 'naan vara maaTTeen — I won’t come'],
				['illa', 'there isn’t; is not', 'kaasu illa — there’s no money']
			],
			[]
		),
		para('{{-la}} is the same for every person: {{avan varala}}, {{naanga varala}}. {{maaTT-}} takes person endings: {{vara maaTTeen / maaTTaan / maaTTaanga}}. For things use -aadhu: {{baS varaadhu}}, “the bus won’t come”.'),
		ex(p('enakku theriyaadhu', 'I don’t know'), p('puriyala', 'I don’t understand'), p('innum varala', 'hasn’t come yet'))
	],
	dialogue: dialogue(
		'Turning down an invitation',
		'A friend invites you to a film.',
		line('Arun', 'innikku paDatthukku variyaa?', 'Will you come to the film today?'),
		you('illa, innikku vara maaTTeen. veela irukku.', 'No, I won’t come today. I have work.', ['illa, innikku varala illa.', 'aamaa, innikku vara maaTTeen.']),
		line('Arun', 'naaLaikku?', 'Tomorrow?'),
		you('naaLaikku kaNDippaa varuveen.', 'Tomorrow I’ll definitely come.', ['naaLaikku vara maaTTeen.', 'naaLaikku varuvaan.']),
		line('Arun', 'sari, TikkeT buk paNReen.', 'OK, I’ll book tickets.')
	),
	lessons: [
		{
			id: 'future-negation-1',
			title: 'I will, I won’t',
			vocab: [
				w('varuveen', 'I will come', 'verb'),
				w('pooveen', 'I will go', 'verb'),
				w('vara maaTTeen', 'I won’t come', 'phrase', { formal: 'vara maaTTeen' }),
				w('saapDa maaTTeen', 'I don’t / won’t eat', 'phrase'),
				w('kaNDippaa', 'definitely', 'adv'),
				w('kaRi', 'meat', 'noun'),
				w('muTTai', 'egg', 'noun')
			],
			exercises: [
				choose(p('naan kaNDippaa varuveen', 'I’ll definitely come'), ['naan kaNDippaa vareen illa', 'naan kaNDippaa varuvaan', 'naan kaNDippaa vandheen']),
				transform('Make it negative (won’t)', p('naan naaLaikku varuveen', 'I’ll come tomorrow'), p('naan naaLaikku vara maaTTeen', 'I won’t come tomorrow'), ['naan naaLaikku varuveen illa', 'naan naaLaikku vara maaTTaan'], {
					explain: 'Infinitive vara + maaTTeen (agreeing with naan).'
				}),
				transform('Make it negative (won’t)', p('avan kaRi saapDuvaan', 'He eats meat'), p('avan kaRi saapDa maaTTaan', 'He doesn’t eat meat'), ['avan kaRi saapDala', 'avan kaRi saapDa maaTTeen']),
				transform('Make it negative (won’t)', p('baS varum', 'The bus will come'), p('baS varaadhu', 'The bus won’t come'), ['baS vara maaTTaan', 'baS varala maaTTeen'], {
					explain: 'For things: -aadhu.'
				}),
				choose(p('naan muTTai saapDa maaTTeen', 'I don’t eat eggs'), ['naan muTTai saapDala', 'naan muTTai saapDuveen', 'naan muTTai illa']),
				fill('ava ___ maaTTaa', 'vara', ['vara', 'varuvaa', 'vandhaa'], 'She won’t come.'),
				build(p('naanga innikku pooga maaTToom', 'We won’t go today'), ['pooveen', 'illa']),
				listen(p('avan vara maaTTaan', 'He won’t come'), ['He’ll come', 'He came', 'He isn’t here']),
				say(p('naan innikku vara maaTTeen', 'I won’t come today', { alt: ['innikku vara maaTTeen'] })),
				speak(p('naan kaNDippaa varuveen', 'I’ll definitely come')),
				speak(p('naan kaRi saapDa maaTTeen', 'I don’t eat meat'))
			]
		},
		{
			id: 'future-negation-2',
			title: 'Didn’t, not yet, don’t know',
			vocab: [
				w('varala', 'didn’t come; isn’t coming', 'verb', { formal: 'varavillai' }),
				w('saapDala', 'didn’t eat', 'verb'),
				w('innum', 'still; yet', 'adv'),
				w('innum varala', 'hasn’t come yet', 'phrase'),
				w('theriyaadhu', 'don’t know', 'phrase'),
				w('puriyala', 'I don’t understand', 'phrase', { formal: 'puriyavillai' }),
				w('kashTam', 'difficult', 'adj'),
				w('sulabham', 'easy', 'adj')
			],
			exercises: [
				transform('Make it negative', p('naan saapTeen', 'I ate'), p('naan saapDala', 'I didn’t eat'), ['naan saapTala', 'naan saapDa maaTTeen'], {
					explain: 'Didn’t: infinitive saapDa + -la, same for every person.'
				}),
				transform('Make it negative', p('avanga vandhaanga', 'They came'), p('avanga varala', 'They didn’t come'), ['avanga vandhala', 'avanga vara maaTTaanga']),
				transform('Make it negative', p('naanga paDam paatthoom', 'We watched the film'), p('naanga paDam paakkala', 'We didn’t watch the film'), ['naanga paDam paatthala', 'naanga paDam illa']),
				choose(p('avan innum varala', 'He hasn’t come yet'), ['avan innum vara maaTTaan', 'avan innum vandhaan', 'avan innum illa vandhaan']),
				fill('enakku ___', 'theriyaadhu', ['theriyaadhu', 'theriyala illa', 'theriyum illa'], 'I don’t know.'),
				fill('mannichchiDunga, ___', 'puriyala', ['puriyala', 'puriyum', 'puriyaadhu illa'], 'Sorry, I don’t understand.'),
				fill('thamizh ___ illa', 'kashTam', ['kashTam', 'sulabham', 'theriyum'], 'Tamil isn’t difficult.'),
				build(p('avanga innum foon paNNala', 'They haven’t called yet'), ['paNNa', 'aachchu']),
				listen(p('innum illa', 'Not yet'), ['Not again', 'No more', 'Not here']),
				say(p('naan adha paakkala', 'I didn’t see it')),
				speak(p('mannichchiDunga, enakku theriyaadhu', 'Sorry, I don’t know')),
				speak(p('thamizh kashTam illa, sulabham', 'Tamil isn’t difficult, it’s easy'))
			]
		}
	],
	drills: ['negation', 'tense-shift']
};

export const places: Unit = {
	id: 'places',
	title: 'Going places',
	subtitle: 'Dative -kku “to”, locative -la “in”, ablative -leerundhu “from”',
	sources: [{ resource: 'asher', where: '§2.1.1.4 case' }, { resource: 'schiffman-ta', where: 'Ch. 2, nouns' }],
	notes: [
		h('Endings, not prepositions'),
		table(
			['noun', 'to (-kku)', 'in, at (-la)', 'from (-leerundhu)'],
			[
				['viiDu (home)', 'viiTTukku', 'viiTla', 'viiTleerundhu'],
				['kaDai (shop)', 'kaDaikku', 'kaDaila', 'kaDaileerundhu'],
				['aafiis (office)', 'aafiiSukku', 'aafiisla', 'aafiisleerundhu'],
				['chennai', 'chennaikku', 'chennaila', 'chennaileerundhu'],
				['uuru (hometown)', 'uurukku', 'uurla', 'uurleerundhu']
			],
			[0, 1, 2, 3]
		),
		para('Written Tamil: -il for “in” ({{viiTTil}}) and -ilirundhu for “from”. Question words: {{enga}} (where), {{engeerundhu}} (from where).'),
		h('In an auto'),
		ex(
			p('aDaiyaaRukku varuviingaLaa?', 'Will you come to Adyar?'),
			p('miiTTar pooDunga', 'Please put the meter on'),
			p('valadhu pakkam thirumbunga', 'Turn right'),
			p('iDadhu pakkam thirumbunga', 'Turn left'),
			p('neeraa poonga', 'Go straight'),
			p('inga niRutthunga', 'Stop here')
		)
	],
	dialogue: dialogue(
		'Taking an auto',
		'You flag down an auto near Central station.',
		you('Ti nagarukku varuviingaLaa?', 'Will you come to T. Nagar?', ['Ti nagarla varuviingaLaa?', 'Ti nagarukku pooReen?']),
		line('Driver', 'vareen, uTkaarunga.', 'I’ll come, sit.'),
		you('miiTTar pooDunga.', 'Put the meter on, please.', ['miiTTar kuDunga.', 'miiTTar veeNDaam.']),
		line('Driver', 'miiTTar illa. nuutthi ambadhu aagum.', 'No meter. It’ll be 150.'),
		you('romba jaasthi. nuuRu thareen.', 'Too much. I’ll give 100.', ['romba kammi. nuuRu kuDunga.', 'sari, nuutthi ambadhu veeNDaam.']),
		line('Driver', 'sari, vaanga.', 'OK, come.'),
		you('aDuttha signalla valadhu pakkam thirumbunga.', 'Turn right at the next signal.', ['aDuttha signalukku iDadhu pakkam.', 'aDuttha signalleerundhu valadhu.']),
		you('inga niRutthunga. nanRi!', 'Stop here. Thanks!', ['anga niRutthunga. nanRi!', 'inga thirumbunga. nanRi!'])
	),
	lessons: [
		{
			id: 'places-1',
			title: 'To and in',
			vocab: [
				w('enga pooRiinga?', 'where are you going?', 'phrase'),
				w('viiTTukku', 'to home', 'phrase'),
				w('aafiiSukku', 'to the office', 'phrase'),
				w('kaDai', 'shop', 'noun'),
				w('maarkkeT', 'market', 'noun'),
				w('skuul', 'school', 'noun', { formal: 'paLLi' }),
				w('aaspatthiri', 'hospital', 'noun', { formal: 'maruttuvamanai' }),
				w('uuru', 'hometown; town', 'noun', { formal: 'uur' })
			],
			exercises: [
				choose(p('naan viiTTukku pooReen', 'I’m going home'), ['naan viiTla pooReen', 'naan viiTleerundhu pooReen', 'naan viiDu pooReen']),
				choose(p('appaa aafiisla irukkaaru', 'Dad is at the office'), ['appaa aafiiSukku irukkaaru', 'appaa aafiisleerundhu irukkaaru', 'appaa aafiis irukkaaru']),
				fill('kuzhandhainga ___ pooRaanga', 'skuulukku', ['skuulukku', 'skuulla', 'skuulleerundhu'], 'The children go to school.'),
				fill('en uuru thamizh_naaTTula ___', 'irukku', ['irukku', 'irukkeen', 'illa'], 'My hometown is in Tamil Nadu.'),
				fill('naan ___ pooReen', 'kaDaikku', ['kaDaikku', 'kaDaila', 'kaDai'], 'I’m going to the shop.'),
				build(p('niinga enga pooRiinga?', 'Where are you going?'), ['engeerundhu', 'yaaru']),
				build(p('naanga naaLaikku aaspatthirikku pooRoom', 'We’re going to the hospital tomorrow'), ['aaspatthirila', 'pooReen']),
				say(p('aaspatthiri enga irukku?', 'Where is the hospital?')),
				meaning(p('avanga maarkkeTTukku pooRaanga', 'They’re going to the market'), ['They are at the market', 'They came from the market', 'Where is the market?']),
				transform('Say “at” instead of “to”', p('viiTTukku', 'to home'), p('viiTla', 'at home'), ['viiTTukkula', 'viiTleerundhu']),
				speak(p('naan viiTTukku pooReen', 'I’m going home')),
				speak(p('niinga enga pooRiinga?', 'Where are you going?'))
			]
		},
		{
			id: 'places-2',
			title: 'From, by, and directions',
			vocab: [
				w('engeerundhu', 'from where', 'question'),
				w('baSla', 'by / on the bus', 'phrase'),
				w('valadhu pakkam', 'to the right', 'phrase'),
				w('iDadhu pakkam', 'to the left', 'phrase'),
				w('neeraa', 'straight', 'adv'),
				w('thirumbunga', 'please turn', 'verb'),
				w('niRutthunga', 'please stop (the vehicle)', 'verb'),
				w('miiTTar pooDunga', 'put the meter on', 'phrase'),
				w('aDuttha', 'next', 'adj'),
				w('evLoo duuram?', 'how far?', 'phrase')
			],
			exercises: [
				choose(p('naan chennaileerundhu vareen', 'I’m coming from Chennai'), ['naan chennaikku vareen', 'naan chennaila vareen', 'naan chennai vareen']),
				fill('niinga ___ variinga?', 'engeerundhu', ['engeerundhu', 'enga', 'engakku'], 'Where are you coming from?'),
				fill('aDuttha signalla ___ pakkam thirumbunga', 'valadhu', ['valadhu', 'valadhula', 'valadhukku'], 'Turn right at the next signal.'),
				build(p('inga niRutthunga', 'Stop here'), ['anga', 'thirumbunga']),
				build(p('aDuttha rooDla iDadhu pakkam thirumbunga', 'Turn left at the next road'), ['valadhu', 'niRutthunga']),
				match(p('valadhu pakkam', 'right'), p('iDadhu pakkam', 'left'), p('neeraa', 'straight'), p('niRutthunga', 'stop')),
				listen(p('iDadhu pakkam thirumbunga', 'Turn left'), ['Turn right', 'Go straight', 'Stop here']),
				listen(p('neeraa poonga', 'Go straight'), ['Turn left', 'Stop here', 'Come back']),
				meaning(p('marinaa biich evLoo duuram?', 'How far is Marina Beach?'), ['How much to Marina Beach?', 'Where is Marina Beach?', 'Is Marina Beach near?']),
				say(p('miiTTar pooDunga', 'Please put the meter on')),
				speak(p('inga valadhu pakkam thirumbunga', 'Turn right here')),
				speak(p('inga niRutthunga, nanRi', 'Stop here, thank you'))
			]
		}
	],
	drills: ['cases']
};

export const feelings: Unit = {
	id: 'feelings',
	title: 'Feelings, wants and knowing',
	subtitle: 'Dative subjects: enakku pasikkudhu, enakku theriyum, enakku piDikkum',
	sources: [{ resource: 'asher', where: '§1.2.1.3 dative subjects' }, { resource: 'schiffman-ta', where: 'Ch. 9' }],
	notes: [
		h('Things happen to you'),
		para('As in Kannada, feelings, knowledge, likes and wants are said with the person in the dative (-kku): “to me hunger is happening”.'),
		table(
			['English', 'Tamil', 'literally'],
			[
				['I’m hungry', 'enakku pasikkudhu', 'to-me is-hungering'],
				['I know', 'enakku theriyum', 'to-me is-known'],
				['I don’t know', 'enakku theriyaadhu', 'to-me isn’t-known'],
				['I want coffee', 'enakku kaapi veeNum', 'to-me coffee needed'],
				['I like dosa', 'enakku dhoosa piDikkum', 'to-me dosa pleases'],
				['I don’t understand', 'enakku puriyala', 'to-me didn’t-become-clear'],
				['I have a headache', 'enakku thala valikkudhu', 'to-me head aches']
			],
			[1]
		),
		table(
			['', 'spoken', 'written'],
			[
				['to me', 'enakku', 'enakku'],
				['to you (informal)', 'unakku', 'unakku'],
				['to him', 'avanukku', 'avanukku'],
				['to her', 'avaLukku', 'avaLukku'],
				['to us', 'engaLukku', 'engaLukku'],
				['to you (polite)', 'ungaLukku', 'ungaLukku'],
				['to them', 'avangaLukku', 'avargaLukku']
			],
			[1, 2]
		),
		tip('{{poodhum}} = enough; {{innum konjam}} = a little more. Useful at every meal.')
	],
	dialogue: dialogue(
		'At a friend’s house',
		'Your friend’s mother insists you eat.',
		line('Aunty', 'vaanga, uTkaarunga. pasikkudhaa?', 'Come, sit. Are you hungry?'),
		you('aamaa, konjam pasikkudhu.', 'Yes, I’m a little hungry.', ['aamaa, naan konjam pasi.', 'aamaa, en pasi irukkeen.']),
		line('Aunty', 'ungaLukku dhoosa piDikkumaa?', 'Do you like dosa?'),
		you('romba piDikkum!', 'I love it!', ['romba veeNDaam!', 'naan romba piDikkum!']),
		line('Aunty', 'innum oNNu veeNumaa?', 'Want another one?'),
		you('poodhum, poodhum! romba nallaa irundhuchchu.', 'Enough, enough! It was very good.', ['veeNum, veeNDaam!', 'poodhum illa! nallaa illa.'])
	),
	lessons: [
		{
			id: 'feelings-1',
			title: 'Hungry, thirsty, tired',
			vocab: [
				w('pasikkudhu', 'is hungry (I’m hungry)', 'verb', { formal: 'pasikkiRadhu' }),
				w('thaagamaa irukku', 'is thirsty', 'phrase'),
				w('thuukkam varudhu', 'is sleepy', 'phrase'),
				w('kuLirudhu', 'feels cold', 'verb'),
				w('veyil', 'heat; sunshine', 'noun'),
				w('kaLaippaa irukku', 'is tired', 'phrase'),
				w('thala valikkudhu', 'head aches', 'phrase', { formal: 'thalai valikkiRadhu' }),
				w('enakku', 'to me', 'pron')
			],
			exercises: [
				choose(p('enakku pasikkudhu', 'I’m hungry'), ['naan pasikkudhu', 'naan pasi irukkeen', 'en pasi']),
				choose(p('enakku thaagamaa irukku', 'I’m thirsty'), ['enakku pasikkudhu', 'naan thaagam', 'enakku thaagam veeNum']),
				fill('___ thuukkam varudhu', 'enakku', ['enakku', 'naan', 'en'], 'I’m sleepy.', { explain: 'Sensations take a dative subject.' }),
				fill('avangaLukku romba ___ irukku', 'kaLaippaa', ['kaLaippaa', 'thuukkam', 'thala'], 'They’re very tired.'),
				build(p('ungaLukku kuLirudhaa?', 'Are you cold?'), ['niinga', 'irukkiinga']),
				build(p('enakku thala valikkudhu', 'I have a headache'), ['naan', 'pasikkudhu']),
				transform('Change to “to her”', p('enakku pasikkudhu', 'I’m hungry'), p('avaLukku pasikkudhu', 'She’s hungry'), ['ava pasikkudhu', 'avaLukku pasikkuRaa']),
				match(p('pasikkudhu', 'hungry'), p('thaagamaa irukku', 'thirsty'), p('thuukkam varudhu', 'sleepy'), p('kuLirudhu', 'cold')),
				listen(p('engaLukku kaLaippaa irukku', 'We’re tired'), ['We feel cold', 'We’re hungry', 'We’re sleepy']),
				say(p('enakku konjam kaLaippaa irukku', 'I’m a little tired')),
				speak(p('enakku pasikkudhu', 'I’m hungry')),
				speak(p('ungaLukku thaagamaa irukkaa?', 'Are you thirsty?'))
			]
		},
		{
			id: 'feelings-2',
			title: 'Know, want, like',
			vocab: [
				w('theriyum', 'known; I know', 'verb', { formal: 'theriyum' }),
				w('piDikkum', 'liked; I like', 'verb'),
				w('piDikkaadhu', 'I don’t like', 'verb'),
				w('veeNum', 'want; need', 'verb'),
				w('poodhum', 'enough', 'phrase'),
				w('innum konjam', 'a little more', 'phrase'),
				w('dhoosa', 'dosa', 'noun', { formal: 'dhoosai' }),
				w('ingiliish', 'English', 'noun')
			],
			exercises: [
				choose(p('enakku thamizh konjam theriyum', 'I know a little Tamil'), ['naan thamizh konjam theriyum', 'enakku thamizh konjam theriyuReen', 'en thamizh konjam']),
				choose(p('avangaLukku ingiliish theriyaadhu', 'They don’t know English'), ['avanga ingiliish theriyaadhu', 'avangaLukku ingiliish theriyum', 'avangaLukku ingiliish illa']),
				fill('ungaLukku enna ___?', 'veeNum', ['veeNum', 'theriyum', 'piDikkudhu'], 'What do you want?'),
				fill('enakku dhoosa romba ___', 'piDikkum', ['piDikkum', 'veeNDaam', 'poodhum'], 'I really like dosa.'),
				fill('enakku kaaram ___', 'piDikkaadhu', ['piDikkaadhu', 'piDikkala illa', 'veeNum'], 'I don’t like spicy food.'),
				build(p('enakku theriyaadhu, mannichchiDunga', 'I don’t know, sorry'), ['naan', 'theriyum']),
				build(p('enakku innum konjam kaapi veeNum', 'I want a little more coffee'), ['veeNDaam', 'naan']),
				transform('Make it negative', p('enakku theriyum', 'I know'), p('enakku theriyaadhu', 'I don’t know'), ['enakku theriyala illa', 'enakku theriyum illa']),
				transform('Make it negative', p('avanukku kaapi piDikkum', 'He likes coffee'), p('avanukku kaapi piDikkaadhu', 'He doesn’t like coffee'), ['avan kaapi piDikkaadhu', 'avanukku kaapi piDikkala maaTTaan']),
				meaning(p('poodhum, poodhum!', 'Enough, enough!'), ['More, more!', 'Delicious!', 'Not yet!']),
				speak(p('enakku thamizh konjam konjam theriyum', 'I know a little bit of Tamil')),
				speak(p('ungaLukku enna veeNum?', 'What do you want?'))
			]
		}
	],
	drills: ['dative-subjects']
};
