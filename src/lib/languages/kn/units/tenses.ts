import type { Unit } from '#lib/core/types.ts';
import {
	build, choose, dialogue, dictate, ex, fill, h, line, list, listen, match, meaning, p, para, say, speak, table, tip, transform, translate, w, you
} from './helpers';

export const pastTense: Unit = {
	id: 'past',
	title: 'Past tense',
	subtitle: 'Past stems, the irregular verbs you need daily, and “uuTa aaytaa?”',
	sources: [
		{ resource: 'schiffman', where: 'Ch. 5, past tense and verb classes' },
		{ resource: 'sridhar', where: '§2.1.3.1 tense; verb classes' },
		{ resource: 'kannada-kali', where: 'Lessons 11–12' }
	],
	notes: [
		h('Past stem + person ending'),
		para('Most verbs form the past stem with **-id-**: maaDu → {{maaDid-}}, nooDu → {{nooDid-}}. Then add a short ending.'),
		table(
			['subject', 'ending', 'maaDu (did)', 'baa (came)', 'hoogu (went)'],
			[
				['naanu', '-e', 'maaDide', 'bande', 'hoode'],
				['niinu', '-e', 'maaDide', 'bande', 'hoode'],
				['avnu', '-a', 'maaDida', 'banda', 'hooda'],
				['avLu', '-aLu', 'maaDidaLu', 'bandaLu', 'hoodaLu'],
				['adu', '-tu / -itu', 'maaDitu', 'bantu', 'hooytu'],
				['naavu', '-vi', 'maaDidvi', 'bandvi', 'hoodvi'],
				['niivu', '-ri', 'maaDidri', 'bandri', 'hoodri'],
				['avru', '-ru', 'maaDidru', 'bandru', 'hoodru']
			],
			[1, 2, 3, 4]
		),
		h('Irregular past stems'),
		para('A small set of very common verbs have their own past stem. Learn them as pairs:'),
		table(
			['verb', 'meaning', 'past stem', 'I …-ed'],
			[
				['baa', 'come', 'band-', 'bande'],
				['hoogu', 'go', 'hood-', 'hoode'],
				['tinnu', 'eat', 'tind-', 'tinde'],
				['koDu', 'give', 'koTT-', 'koTTe'],
				['biDu', 'leave', 'biTT-', 'biTTe'],
				['iDu', 'put', 'iTT-', 'iTTe'],
				['nagu', 'laugh', 'nakk-', 'nakke'],
				['eeLu', 'get up', 'edd-', 'edde'],
				['nillu', 'stand', 'nint-', 'ninte'],
				['aagu', 'happen, become', 'aay-', 'aaytu (it happened)'],
				['iru', 'be', 'idd-', 'idde (I was)']
			],
			[0, 2, 3]
		),
		tip('Written past endings are longer: maaDidenu, maaDidanu, maaDidevu. In speech these shrink to maaDide, maaDida, maaDidvi.'),
		h('aaytu: the most useful past form'),
		para('{{aaytu}} (“it happened / it became / done”) is everywhere:'),
		ex(
			p('uuTa aaytaa?', 'Have you eaten?', { lit: 'meal happened?', note: 'A standard friendly greeting around mealtimes.' }),
			p('eenu aaytu?', 'What happened?'),
			p('eShTu aaytu?', 'How much did it come to?'),
			p('sari, aaytu', 'OK, done / fine')
		)
	],
	dialogue: dialogue(
		'Monday morning',
		'A colleague asks about your weekend.',
		line('Suma', 'vaarada koneyalli eenu maaDidri?', 'What did you do at the weekend?'),
		you('naanu maisuurige hoode.', 'I went to Mysuru.', ['naanu maisuurige hoogtiini.', 'naanu maisuurinda hoode.']),
		line('Suma', 'oho! aramane nooDidraa?', 'Oh! Did you see the aramane?'),
		you('houdu, nooDide. tumba chennaagittu.', 'Yes, I saw it. It was very nice.', ['houdu, nooDtiini. tumba chennaagide.', 'houdu, nooDida. tumba chennaagittu.']),
		line('Suma', 'yaara jote hoodri?', 'Who did you go with?'),
		you('nanna sneehitara jote hoode. bassalli hoodvi.', 'I went with my friends. We went by bus.', ['nanna sneehitara jote hoodru. bassalli hoodri.', 'nanna sneehitarige hoode.'])
	),
	lessons: [
		{
			id: 'past-1',
			title: 'I went, I came, I ate',
			vocab: [
				w('hoode', 'I went', 'verb', { formal: 'hoodenu' }),
				w('bande', 'I came', 'verb', { formal: 'bandenu' }),
				w('tinde', 'I ate', 'verb', { formal: 'tindenu' }),
				w('maaDide', 'I did', 'verb', { formal: 'maaDidenu' }),
				w('nooDide', 'I saw', 'verb', { formal: 'nooDidenu' }),
				w('ninne', 'yesterday', 'adv'),
				w('monne', 'day before yesterday', 'adv'),
				w('kaLeda vaara', 'last week', 'phrase'),
				w('eenu aaytu?', 'what happened?', 'phrase'),
				w('uuTa aaytaa?', 'have you eaten?', 'phrase')
			],
			exercises: [
				choose(p('naanu ninne aafiisige hoode', 'I went to the office yesterday'), ['naanu ninne aafiisige hoogtiini', 'naanu ninne aafiisige hooda', 'naanu naaLe aafiisige hoode']),
				choose(p('avru ninne bandru', 'They came yesterday'), ['avru ninne bandaru', 'avru ninne bartaare', 'avru ninne banda']),
				fill('avLu doose ___', 'tindaLu', ['tindaLu', 'tinda', 'tintaaLe'], 'She ate dosa.'),
				fill('naavu sinimaa ___', 'nooDidvi', ['nooDidvi', 'nooDide', 'nooDtiivi'], 'We watched a film.'),
				fill('niivu yaavaaga ___?', 'bandri', ['bandri', 'bande', 'bartiiri'], 'When did you come?'),
				transform('Put it in the past', p('naanu maisuurige hoogtiini', 'I’ll go to Mysuru'), p('naanu maisuurige hoode', 'I went to Mysuru'), ['naanu maisuurige hoogide', 'naanu maisuurige hooda'], {
					explain: 'hoogu has the irregular past stem hood-.'
				}),
				transform('Put it in the past', p('avnu kelsa maaDtaane', 'He works'), p('avnu kelsa maaDida', 'He worked'), ['avnu kelsa maaDide', 'avnu kelsa maaDidru']),
				transform('Put it in the past', p('avLu bartaaLe', 'She’ll come'), p('avLu bandaLu', 'She came'), ['avLu baridaLu', 'avLu banda']),
				build(p('naanu ninne raatri doose tinde', 'I ate dosa last night'), ['tintiini', 'naaLe']),
				listen(p('eenu aaytu?', 'What happened?'), ['What is this?', 'How much was it?', 'Did you eat?']),
				speak(p('uuTa aaytaa?', 'Have you eaten?')),
				speak(p('naanu kaLeda vaara bengaLuurige bande', 'I came to Bengaluru last week'))
			]
		},
		{
			id: 'past-2',
			title: 'Gave, left, forgot',
			vocab: [
				w('koTTe', 'I gave', 'verb'),
				w('biTTe', 'I left (something)', 'verb'),
				w('maretu biTTe', 'I forgot', 'phrase', { lit: 'having-forgotten I-left' }),
				w('kaLedu hooytu', 'it got lost', 'phrase'),
				w('heeLide', 'I said / told', 'verb'),
				w('keeLide', 'I asked', 'verb'),
				w('idde', 'I was (somewhere)', 'verb'),
				w('ittu', 'it was; there was', 'verb'),
				w('chennaagittu', 'it was good', 'phrase'),
				w('maLe bantu', 'it rained', 'phrase', { lit: 'rain came' })
			],
			exercises: [
				choose(p('naanu avrige duDDu koTTe', 'I gave them money'), ['naanu avrige duDDu koDide', 'naanu avru duDDu koTTe', 'naanu avrige duDDu koDtiini'], {
					explain: 'koDu → past stem koTT-. The receiver takes the dative (avrige).'
				}),
				choose(p('nanna foonu kaLedu hooytu', 'My phone got lost'), ['nanna foonu kaLedu hoode', 'nanna foonu hooytu illa', 'nanna foonu kaLedide']),
				fill('kShamisi, naanu ___ biTTe', 'maretu', ['maretu', 'marete', 'maretide'], 'Sorry, I forgot.'),
				fill('ninne naanu maneli ___', 'idde', ['idde', 'iddiini', 'ittu'], 'Yesterday I was at home.'),
				fill('ninne tumba maLe ___', 'bantu', ['bantu', 'banda', 'barutte'], 'It rained a lot yesterday.'),
				fill('uuTa tumba ___', 'chennaagittu', ['chennaagittu', 'chennaagide', 'chennaagilla'], 'The food was very good.'),
				transform('Put it in the past', p('avnu nange heeLtaane', 'He’ll tell me'), p('avnu nange heeLida', 'He told me'), ['avnu nange heeLide', 'avnu nange heeLidaLu']),
				transform('Put it in the past', p('naavu bassalli hoogtiivi', 'We go by bus'), p('naavu bassalli hoodvi', 'We went by bus'), ['naavu bassalli hoogidvi', 'naavu bassalli hoodru']),
				match(p('koTTe', 'I gave'), p('biTTe', 'I left'), p('heeLide', 'I told'), p('keeLide', 'I asked'), p('idde', 'I was')),
				translate(p('naanu kii maneli biTTe', 'I left the key at home', { altEn: ['I left the keys at home'] })),
				speak(p('kShamisi, maretu biTTe', 'Sorry, I forgot')),
				dictate(p('avLu nakkaLu', 'She laughed'))
			]
		}
	],
	drills: ['conjugation', 'tense-shift']
};

export const pastNegative: Unit = {
	id: 'past-negative',
	title: 'Didn’t, not yet, did you?',
	subtitle: 'Past negative -lilla, innuu “yet”, and past-tense questions',
	sources: [
		{ resource: 'sridhar', where: '§1.11 negation; §1.1.1 yes/no questions' },
		{ resource: 'schiffman', where: 'Ch. 6' }
	],
	notes: [
		h('Didn’t: infinitive + -lilla'),
		para('Like the present negative, the past negative ignores person: infinitive + **-lilla**.'),
		ex(p('naanu tinnalilla', 'I didn’t eat'), p('avru baralilla', 'They didn’t come'), p('nange gottaagalilla', 'I didn’t realise', { lit: 'to-me known-didn’t-become' })),
		table(['', 'present-future', 'past'], [['positive', 'bartiini', 'bande'], ['negative', 'baralla', 'baralilla']], [1, 2]),
		h('innuu: yet, still, more'),
		ex(p('innuu illa', 'Not yet'), p('avnu innuu baralilla', 'He hasn’t come yet'), p('innuu swalpa', 'A little more')),
		h('Past questions'),
		para('Lengthen the final vowel as usual. The spoken forms you’ll hear most:'),
		table(
			['to', 'statement', 'question'],
			[
				['friend', 'tinde', 'tindyaa? — did you eat?'],
				['elder', 'tindri', 'tindraa? — did you eat?'],
				['about him', 'banda', 'bandaa? / bandnaa? — did he come?'],
				['about them', 'bandru', 'bandraa? — did they come?'],
				['about it', 'aaytu', 'aaytaa? — did it happen? done?']
			],
			[1, 2]
		),
		tip('Answering: repeat the verb rather than just saying yes. “tindraa?” → “tinde” (I ate) or “innuu illa” (not yet).')
	],
	dialogue: dialogue(
		'Has the koriyar come?',
		'You call your flatmate.',
		you('koriyar bantaa?', 'Did the koriyar come?', ['koriyar bartaa?', 'koriyar banda illa?']),
		line('Flatmate', 'innuu illa. ninne avru foonu maaDidraa?', 'Not yet. Did they call yesterday?'),
		you('illa, foonu maaDalilla. meseej kaLsidru.', 'No, they didn’t call. They sent a meseej.', ['illa, foonu maaDilla. meseej kaLsidru.', 'alla, foonu maaDalla.']),
		line('Flatmate', 'sari, bandre heeLtiini.', 'OK, I’ll tell you if it comes.')
	),
	lessons: [
		{
			id: 'past-negative-1',
			title: 'I didn’t',
			vocab: [
				w('tinnalilla', 'didn’t eat', 'verb'),
				w('baralilla', 'didn’t come', 'verb'),
				w('hoogalilla', 'didn’t go', 'verb'),
				w('maaDalilla', 'didn’t do', 'verb'),
				w('nooDalilla', 'didn’t see', 'verb'),
				w('innuu illa', 'not yet', 'phrase'),
				w('innuu', 'yet; still; more', 'adv'),
				w('gottaagalilla', 'didn’t realise / know', 'phrase')
			],
			exercises: [
				transform('Make it negative', p('naanu tinde', 'I ate'), p('naanu tinnalilla', 'I didn’t eat'), ['naanu tindilla', 'naanu tinnalla'], {
					explain: 'Past negative: infinitive tinna + -lilla. (-lla alone would be “don’t eat”.)'
				}),
				transform('Make it negative', p('avru bandru', 'They came'), p('avru baralilla', 'They didn’t come'), ['avru bandrilla', 'avru baralla']),
				transform('Make it negative', p('naavu sinimaa nooDidvi', 'We watched the film'), p('naavu sinimaa nooDalilla', 'We didn’t watch the film'), ['naavu sinimaa nooDidvilla', 'naavu sinimaa nooDalla']),
				choose(p('avnu innuu baralilla', 'He hasn’t come yet'), ['avnu innuu baralla', 'avnu innuu banda', 'avnu innuu illa banda']),
				choose(p('naanu ninne aafiisige hoogalilla', 'I didn’t go to the office yesterday'), ['naanu ninne aafiisige hoogalla', 'naanu ninne aafiisige hoode', 'naanu naaLe aafiisige hoogalilla']),
				fill('kShamisi, nange ___', 'gottaagalilla', ['gottaagalilla', 'gottilla aaytu', 'gottalla'], 'Sorry, I didn’t realise.'),
				fill('naanu ivattu tiNDi ___', 'tinnalilla', ['tinnalilla', 'tinnalla', 'tinde'], 'I didn’t eat breakfast today.'),
				build(p('avru innuu foonu maaDalilla', 'They haven’t called yet'), ['maaDalla', 'aaytu']),
				listen(p('innuu illa', 'Not yet'), ['Not again', 'No more', 'Not here']),
				say(p('naanu adanna nooDalilla', 'I didn’t see it')),
				speak(p('innuu illa', 'Not yet')),
				speak(p('kShamisi, naanu baralilla', 'Sorry, I didn’t come'))
			]
		},
		{
			id: 'past-negative-2',
			title: 'Did you…?',
			vocab: [
				w('tindraa?', 'did you eat? (polite)', 'phrase'),
				w('tindyaa?', 'did you eat? (informal)', 'phrase'),
				w('bandraa?', 'did (they / you) come?', 'phrase'),
				w('aaytaa?', 'done? finished?', 'phrase'),
				w('foonu maaDi', 'please call', 'phrase'),
				w('kaLsu', 'send', 'verb'),
				w('meseej kaLsidru', 'they sent a meseej', 'phrase')
			],
			exercises: [
				transform('Ask the question (polite)', p('niivu uuTa maaDidri', 'You ate'), p('niivu uuTa maaDidraa?', 'Did you eat?'), ['niivu uuTa maaDidri eenu?', 'niivu uuTa maaDtiiraa?']),
				transform('Ask a friend', p('niinu sinimaa nooDide', 'You watched the film'), p('niinu sinimaa nooDidyaa?', 'Did you watch the film?'), ['niinu sinimaa nooDidaa?', 'niinu sinimaa nooDtiiyaa?'], {
					explain: 'After -e, a y glide: nooDide → nooDidyaa.'
				}),
				choose(p('avru bandraa?', 'Did they come?'), ['avru bartaaraa?', 'avru bandru', 'avru yaaru bandru?']),
				meaning(p('kelsa aaytaa?', 'Is the work done?'), ['Is there work?', 'Will you work?', 'Where is the work?']),
				fill('“uuTa aaytaa?” — “___”', 'aaytu', ['aaytu', 'aagatte', 'aagalla'], '“Have you eaten?” — “Yes (done).”'),
				fill('“avnu bandaa?” — “innuu ___”', 'illa', ['illa', 'alla', 'baralla'], '“Did he come?” — “Not yet.”'),
				build(p('niivu nanna meseej nooDidraa?', 'Did you see my meseej?'), ['nooDide', 'ninna']),
				say(p('niivu tindraa?', 'Did you eat? (polite)')),
				listen(p('niivu hampi nooDidraa?', 'Have you seen Hampi?'), ['Will you see Hampi?', 'Where is Hampi?', 'I saw Hampi']),
				speak(p('kelsa aaytaa?', 'Is the work done?')),
				speak(p('niivu uuTa maaDidraa?', 'Did you eat?'))
			]
		}
	],
	drills: ['negation', 'tense-shift']
};

export const continuous: Unit = {
	id: 'continuous',
	title: 'Right now & so far',
	subtitle: 'Continuous -tiddiini, perfect -iddiini, and “it’s been two years”',
	sources: [
		{ resource: 'schiffman', where: 'Ch. 7, aspect: continuous and perfect' },
		{ resource: 'sridhar', where: '§2.1.3.2 aspect' }
	],
	notes: [
		h('Continuous: happening now'),
		para('Non-past stem + the forms of iru “be”: {{maaDt-}} + {{iddiini}} → {{maaDtiddiini}} “I am doing”. Compare {{maaDtiini}} “I do / will do”.'),
		table(
			['', 'I', 'you (polite)', 'he', 'it', 'they'],
			[
				['is …-ing', 'maaDtiddiini', 'maaDtiddiiri', 'maaDtidaane', 'maaDtide', 'maaDtidaare'],
				['was …-ing', 'maaDtidde', 'maaDtiddri', 'maaDtidda', 'maaDtittu', 'maaDtiddru']
			],
			[1, 2, 3, 4, 5]
		),
		ex(p('eenu maaDtiddiira?', 'What are you doing?'), p('maLe bartide', 'It’s raining', { lit: 'rain is-coming' }), p('naanu bartiddiini!', 'I’m coming! (on my way)')),
		h('Perfect: has happened (and still matters)'),
		para('Conjunctive participle (maaDi, bandu, hoogi) + iru: {{maaDiddiini}} “I have done”, {{bandidaare}} “they have come / are here”.'),
		ex(p('naanu hampi nooDiddiini', 'I have seen Hampi'), p('avru bandidaare', 'They have arrived'), p('niivu tindiddiiraa?', 'Have you eaten?')),
		h('Time since'),
		para('To say how long since something happened: participle + time + {{aaytu}}.'),
		ex(p('naanu bengaLuurige bandu eraDu varSha aaytu', 'It’s been two years since I came to Bengaluru', { lit: 'I Bengaluru-to having-come two years became' })),
		tip('Negative of the continuous: {{maaDtilla}} “isn’t doing (now)”.')
	],
	dialogue: dialogue(
		'On the phone, running late',
		'Your friend calls; you’re stuck in traffic.',
		line('Raghu', 'elli iddiiya? naavu kaaytiddiivi.', 'Where are you? We’re waiting.'),
		you('bartiddiini! Traafikalli iddiini.', 'I’m coming! I’m in traffic.', ['bande! Traafikalli iddiini.', 'bartiini illa! Traafikalli.']),
		line('Raghu', 'eShTu hottu aagatte?', 'How long will it take?'),
		you('hattu nimiSha. niivu uuTa maaDtiddiiraa?', 'Ten minutes. Are you eating?', ['hattu nimiSha. niivu uuTa maaDidri?', 'hattu gaNTe. niivu uuTa maaDtiiri?']),
		line('Raghu', 'illa, innuu shuru maaDilla. kaaytiddiivi.', 'No, haven’t started yet. We’re waiting.')
	),
	lessons: [
		{
			id: 'continuous-1',
			title: 'What are you doing?',
			vocab: [
				w('maaDtiddiini', 'I am doing', 'verb', { formal: 'maaDuttiddeene' }),
				w('bartiddiini', 'I am coming', 'verb'),
				w('hoogtiddiini', 'I am going', 'verb'),
				w('kaaytiddiini', 'I am waiting', 'verb'),
				w('maLe', 'rain', 'noun'),
				w('maLe bartide', 'it’s raining', 'phrase'),
				w('iiga', 'now', 'adv'),
				w('Traafik', 'traffic', 'noun'),
				w('nimiSha', 'minute', 'noun')
			],
			exercises: [
				choose(p('eenu maaDtiddiira?', 'What are you doing?'), ['eenu maaDtiiri?', 'eenu maaDidri?', 'eenu maaDbeeku?'], {
					explain: 'Right now → continuous (-tiddiiri). eenu maaDtiiri? asks what you do in general (job).'
				}),
				choose(p('naanu iiga uuTa maaDtiddiini', 'I’m eating now'), ['naanu iiga uuTa maaDtiini', 'naanu iiga uuTa maaDide', 'naanu iiga uuTa maaDalla']),
				fill('avru ___, kaayi', 'bartidaare', ['bartidaare', 'bandru', 'bartaare'], 'They’re coming, wait.'),
				fill('horage maLe ___', 'bartide', ['bartide', 'bantu', 'barutte'], 'It’s raining outside.'),
				transform('Make it continuous (happening now)', p('avLu oodtaaLe', 'She studies'), p('avLu oodtidaaLe', 'She is studying'), ['avLu oodidaaLe', 'avLu oodtaaLe ide']),
				transform('Make it continuous', p('naavu kaaytiivi', 'We’ll wait'), p('naavu kaaytiddiivi', 'We are waiting'), ['naavu kaaydvi', 'naavu kaaytidaare']),
				build(p('niivu ellige hoogtiddiira?', 'Where are you going?'), ['hoogtiiri', 'elli']),
				listen(p('naanu bartiddiini', 'I’m on my way'), ['I came', 'I’m not coming', 'I’ll come tomorrow']),
				meaning(p('naanu eenu maaDtilla', 'I’m not doing anything'), ['I don’t do anything', 'I did nothing', 'What am I doing?']),
				say(p('naanu Traafikalli iddiini', 'I’m in traffic')),
				speak(p('eenu maaDtiddiira?', 'What are you doing?')),
				speak(p('bartiddiini, aidu nimiSha', 'I’m coming, five minutes'))
			]
		},
		{
			id: 'continuous-2',
			title: 'Have you ever…?',
			vocab: [
				w('nooDiddiini', 'I have seen', 'verb'),
				w('bandidaare', 'they have come / are here', 'verb'),
				w('tindiddiini', 'I have eaten', 'verb'),
				w('varSha', 'year', 'noun'),
				w('tingaLu', 'month', 'noun'),
				w('vaara', 'week', 'noun'),
				w('malagtidde', 'I was sleeping', 'verb'),
				w('yaavattuu', 'ever (with negative: never)', 'adv')
			],
			exercises: [
				choose(p('naanu hampi nooDiddiini', 'I have seen Hampi'), ['naanu hampi nooDtiddiini', 'naanu hampi nooDtiini', 'naanu hampi nooDiddiivi']),
				fill('niivu maisuuru aramane ___?', 'nooDiddiiraa', ['nooDiddiiraa', 'nooDtiddiiraa', 'nooDtiiraa'], 'Have you seen Mysore Palace?'),
				fill('avru ___, banni', 'bandidaare', ['bandidaare', 'bartaare', 'bandru'], 'They’ve arrived, come.'),
				fill('ninne raatri naanu ___, foonu nooDalilla', 'malagtidde', ['malagtidde', 'malagtiddiini', 'malagide'], 'I was sleeping last night, didn’t see the phone.'),
				build(p('naanu bengaLuurige bandu eraDu varSha aaytu', 'It’s been two years since I came to Bengaluru'), ['bande', 'aagatte']),
				build(p('kannaDa kalitu muuru tingaLu aaytu', 'It’s been three months since I started learning Kannada'), ['vaara', 'kaliyoodu']),
				transform('Make it perfect (“have …”)', p('naanu tinde', 'I ate'), p('naanu tindiddiini', 'I have eaten'), ['naanu tintiddiini', 'naanu tinde iddiini']),
				transform('Make it past continuous', p('avLu maataaDtidaaLe', 'She is speaking'), p('avLu maataaDtiddaLu', 'She was speaking'), ['avLu maataaDidaLu', 'avLu maataaDtide']),
				match(p('varSha', 'year'), p('tingaLu', 'month'), p('vaara', 'week'), p('nimiSha', 'minute')),
				translate(p('naanu ii sinimaa nooDiddiini', 'I have seen this film', { altEn: ['I have seen this movie', 'I’ve seen this movie'] })),
				speak(p('niivu hampi nooDiddiiraa?', 'Have you seen Hampi?')),
				speak(p('naanu bengaLuurige bandu ondu varSha aaytu', 'It’s been a year since I came to Bengaluru'))
			]
		}
	],
	drills: ['conjugation', 'tense-shift']
};

export const commands: Unit = {
	id: 'commands',
	title: 'Requests & commands',
	subtitle: 'Informal vs polite imperatives, “let’s”, “don’t”, and asking favours',
	sources: [
		{ resource: 'sridhar', where: '§1.1.3 imperatives' },
		{ resource: 'kannadagottilla', where: 'Polite Kannada' },
		{ resource: 'kannada-kali', where: 'Lesson 9' }
	],
	notes: [
		h('Two levels of command'),
		table(
			['verb', 'informal (niinu)', 'polite (niivu)'],
			[
				['come', 'baa', 'banni'],
				['go', 'hoogu', 'hoogi'],
				['sit', 'kuutko', 'kuutkoLLi'],
				['tell', 'heeLu', 'heeLi'],
				['give', 'koDu', 'koDi'],
				['look', 'nooDu', 'nooDi'],
				['take', 'tagoo', 'tagoLLi'],
				['wait', 'kaayi', 'kaayiri']
			],
			[1, 2]
		),
		para('The informal form is the bare stem; the polite form usually adds **-i**. With strangers, staff and elders, always use polite forms — and soften with {{swalpa}} (“a little”).'),
		h('Let’s …: -ooNa'),
		ex(p('hoogooNa', 'Let’s go'), p('uuTa maaDooNa', 'Let’s eat'), p('naaLe sigooNa', 'Let’s meet tomorrow')),
		h('Don’t …: -beeDa / -beeDi'),
		ex(p('Tenshan tagoLbeeDa', 'Don’t worry (informal)', { lit: 'Tenshan don’t-take' }), p('illi sigareeT seedabeeDi', 'Please don’t smoke here')),
		h('Asking a favour: a question in the future'),
		para('The politest request is a question: “will you …?”'),
		ex(p('swalpa sahaaya maaDtiiraa?', 'Could you help a little?'), p('swalpa nidhaanavaagi maataaDtiiraa?', 'Could you speak a bit slowly?')),
		tip('Bengaluru’s unofficial motto: {{swalpa aDjasT maaDkoLLi}} — “please aDjasT a little” (on a crowded bus, a shared table, life).')
	],
	dialogue: dialogue(
		'Asking someone to slow down',
		'A shopkeeper is explaining directions very fast.',
		line('Shopkeeper', 'neeravaagi hoogi, eraDneeya kraas, balakke, aameele…', 'Go straight, second cross, right, then…'),
		you('kShamisi, swalpa nidhaanavaagi heeLtiiraa?', 'Sorry, could you say it a bit slowly?', ['kShamisi, beega heeLi.', 'kShamisi, nidhaanavaagi heeLu.']),
		line('Shopkeeper', 'sari. neeravaagi hoogi.', 'OK. Go straight.'),
		you('innond sala heeLi.', 'Say it once more, please.', ['innond sala heeLu.', 'innond sala keeLi.']),
		line('Shopkeeper', 'eraDneeya kraasalli balakke tirugi.', 'At the second cross, turn right.'),
		you('artha aaytu, tumba dhanyavaada!', 'Understood, thanks a lot!', ['artha aagalilla, dhanyavaada!', 'gottilla, tumba dhanyavaada!'])
	),
	lessons: [
		{
			id: 'commands-1',
			title: 'Come, sit, eat',
			vocab: [
				w('banni', 'please come', 'verb'),
				w('kuutkoLLi', 'please sit', 'verb'),
				w('tagoLLi', 'please take', 'verb'),
				w('heeLi', 'please tell', 'verb'),
				w('nooDi', 'please look', 'verb'),
				w('kaayiri', 'please wait', 'verb'),
				w('baa', 'come (informal)', 'verb'),
				w('beega', 'quickly; early', 'adv'),
				w('nidhaanavaagi', 'slowly', 'adv'),
				w('innond sala', 'once more', 'phrase')
			],
			exercises: [
				choose(p('banni, kuutkoLLi', 'Please come in and sit'), ['baa, kuutko', 'banni, kuutko', 'bande, kuutkoNDe']),
				choose(p('beega baa!', 'Come quickly! (to a friend)'), ['beega banni!', 'beega bande!', 'beega bartiini!']),
				choose(p('swalpa kaayiri', 'Please wait a little'), ['swalpa kaayi', 'swalpa kaaytiini', 'swalpa kaaydri'], {
					explain: 'To a stranger or elder use the polite -iri / -i form.'
				}),
				transform('Make it polite', p('illi baa', 'Come here'), p('illi banni', 'Please come here'), ['illi baai', 'illi bartiini']),
				transform('Make it polite', p('nange heeLu', 'Tell me'), p('nange heeLi', 'Please tell me'), ['nange heeLiri illa', 'nange heeLide']),
				transform('Make it informal', p('nooDi', 'Please look'), p('nooDu', 'Look'), ['nooDide', 'nooDtiini']),
				build(p('swalpa nidhaanavaagi maataaDi', 'Please speak slowly'), ['beega', 'maataaDu']),
				build(p('innond sala heeLi', 'Please say it again'), ['keeLi', 'ondu']),
				match(p('banni', 'please come'), p('kuutkoLLi', 'please sit'), p('tagoLLi', 'please take'), p('kaayiri', 'please wait')),
				listen(p('kuutkoLLi', 'Please sit'), ['Please stand', 'Please eat', 'Please wait']),
				speak(p('swalpa nidhaanavaagi maataaDi', 'Please speak slowly')),
				speak(p('innond sala heeLi', 'Please say it again'))
			]
		},
		{
			id: 'commands-2',
			title: 'Let’s, don’t, could you',
			vocab: [
				w('hoogooNa', 'let’s go', 'verb'),
				w('sigooNa', 'let’s meet', 'verb'),
				w('-beeDa', 'don’t (informal)', 'particle'),
				w('-beeDi', 'don’t (polite)', 'particle'),
				w('sahaaya', 'help', 'noun'),
				w('… maaDtiiraa?', 'would you …? (polite request)', 'phrase'),
				w('laiT haaki', 'turn on the light', 'phrase'),
				w('aarisi', 'turn off', 'verb'),
				w('baagilu muchchi', 'close the door', 'phrase'),
				w('swalpa aDjasT maaDkoLLi', 'please aDjasT a little', 'phrase')
			],
			exercises: [
				choose(p('naaLe sigooNa', 'Let’s meet tomorrow'), ['naaLe sigtiini', 'naaLe sigbeeDa', 'naaLe sigi']),
				choose(p('Tenshan tagoLbeeDa', 'Don’t worry'), ['Tenshan tagoLLi', 'Tenshan tagoLLooNa', 'Tenshan illa beeDa']),
				fill('illi fooToo ___', 'tegeyabeeDi', ['tegeyabeeDi', 'tegeyi', 'tegeyooNa'], 'Please don’t take photos here.', {
					instruction: 'Choose the polite “don’t”'
				}),
				fill('uuTa ___', 'maaDooNa', ['maaDooNa', 'maaDbeeDa', 'maaDide'], 'Let’s eat.'),
				build(p('swalpa sahaaya maaDtiiraa?', 'Could you help a little?'), ['maaDi', 'beeDa']),
				build(p('dayaviTTu baagilu muchchi', 'Please close the door'), ['tegi', 'muchchu']),
				transform('Make it a polite request', p('swalpa sahaaya maaDi', 'Help a little'), p('swalpa sahaaya maaDtiiraa?', 'Could you help a little?'), ['swalpa sahaaya maaDide?', 'swalpa sahaaya maaDbeeDi?']),
				transform('Make it “don’t” (polite)', p('alli hoogi', 'Go there'), p('alli hoogabeeDi', 'Don’t go there'), ['alli hoogalla', 'alli hoogilla']),
				meaning(p('fyaan aarisi', 'Turn off the fan'), ['Turn on the fan', 'Buy a fan', 'The fan is broken']),
				say(p('hoogooNa', 'Let’s go')),
				speak(p('swalpa aDjasT maaDkoLLi', 'Please aDjasT a little')),
				speak(p('swalpa sahaaya maaDtiiraa?', 'Could you help a little?'))
			]
		}
	],
	drills: ['modals']
};

export const modals: Unit = {
	id: 'modals',
	title: 'Must, may, can',
	subtitle: 'beeku, bahudu, -kke aagatte, and “should have”',
	sources: [
		{ resource: 'sridhar', where: '§2.1.3.4 modality' },
		{ resource: 'schiffman', where: 'Ch. 8, modals' }
	],
	notes: [
		h('Stem + modal (same for every person)'),
		table(
			['meaning', 'ending', 'example'],
			[
				['must, have to', '-beeku', 'naanu hoogbeeku — I have to go'],
				['don’t (need to)', '-beeDa', 'niivu barbeeDa — you needn’t come'],
				['may, might', '-bahudu', 'maLe barbahudu — it might rain'],
				['should have', '-beekittu', 'beega barbeekittu — (I) should have come early']
			],
			[1]
		),
		h('Can: three different ideas'),
		list(
			'**Know how** (a skill): dative + {{barutte}} — {{nange iiju barutte}} “I can swim”.',
			'**Be able** (circumstances allow): dative + infinitive + {{-kke aagatte}} — {{nange naaLe barakke aagatte}} “I can come tomorrow”.',
			'**Be allowed**: {{-bahudu}} — {{niivu oLage barbahudu}} “you may come in”.'
		),
		ex(p('nange ivattu barakke aagalla', 'I can’t come today'), p('nimge kannaDa oodakke barutteyaa?', 'Can you read Kannada?'), p('illi fooToo tegeyabahudaa?', 'May I take a photo here?')),
		tip('Bengaluru speakers often say -ooke instead of -akke: {{barooke aagalla}}, {{maaDooke aagatte}}. Both are accepted in exercises.')
	],
	dialogue: dialogue(
		'Rescheduling',
		'A friend wants to meet today.',
		line('Kavya', 'ivattu saayankaala sigooNaa?', 'Shall we meet this evening?'),
		you('kShamisi, ivattu nange barakke aagalla. kelsa ide.', 'Sorry, I can’t come today. I have work.', ['kShamisi, ivattu nange baralla. kelsa ide.', 'kShamisi, ivattu naanu barbahudu.']),
		line('Kavya', 'naaLe aagattaa?', 'Is tomorrow possible?'),
		you('naaLe aagatte. aaru gaNTege sigooNa.', 'Tomorrow works. Let’s meet at six.', ['naaLe aagalla. aaru gaNTege sigooNa.', 'naaLe beeku. aaru gaNTe.']),
		line('Kavya', 'sari. naanu beega horaDbeeku, aidu gaNTege bartiini.', 'OK. I have to leave early, I’ll come at five.')
	),
	lessons: [
		{
			id: 'modals-1',
			title: 'Have to, needn’t, may',
			vocab: [
				w('hoogbeeku', 'have to go', 'verb'),
				w('barbeeDa', 'needn’t come; don’t come', 'verb'),
				w('barbahudu', 'may come; might come', 'verb'),
				w('horaDu', 'set out; leave', 'verb'),
				w('horaDbeeku', 'have to leave', 'verb'),
				w('kuutkoLbahudu', 'may sit', 'verb'),
				w('kuDibeeku', 'have to drink', 'verb'),
				w('beekittu', 'should have', 'particle')
			],
			exercises: [
				choose(p('naanu iiga hoogbeeku', 'I have to go now'), ['naanu iiga hoogtiini', 'naanu iiga hoogbahudu', 'naanu iiga hoogbeeDa']),
				choose(p('niivu illi kuutkoLbahudu', 'You may sit here'), ['niivu illi kuutkoLbeeku', 'niivu illi kuutkoLbeeDa', 'niivu illi kuutkoLLi']),
				fill('naaLe maLe ___', 'barbahudu', ['barbahudu', 'barbeeku', 'barbeeDa'], 'It might rain tomorrow.'),
				fill('niivu tumba niiru ___', 'kuDibeeku', ['kuDibeeku', 'kuDibahudu', 'kuDiyalla'], 'You must drink a lot of water.'),
				fill('naavu eeLu gaNTege ___', 'horaDbeeku', ['horaDbeeku', 'horaDbahudu', 'horaDide'], 'We have to leave at seven.'),
				fill('niivu ___, naanu maaDtiini', 'barbeeDa', ['barbeeDa', 'barbeeku', 'baralla'], 'You needn’t come, I’ll do it.'),
				transform('Say “I should have …”', p('naanu beega bande', 'I came early'), p('naanu beega barbeekittu', 'I should have come early'), ['naanu beega barbeeku', 'naanu beega barbahudu']),
				build(p('niivu illi kaaru nilsabahudu', 'You can park the car here'), ['beeDa', 'nilsi']),
				meaning(p('ivattu kelsakke hoogbeeDa', 'You don’t have to go to work today'), ['You must go to work today', 'You may go to work today', 'You went to work today']),
				say(p('naanu hoogbeeku', 'I have to go')),
				speak(p('kShamisi, naanu iiga hoogbeeku', 'Sorry, I have to go now')),
				speak(p('naaLe maLe barbahudu', 'It might rain tomorrow'))
			]
		},
		{
			id: 'modals-2',
			title: 'Can and can’t',
			vocab: [
				w('barakke aagatte', 'can come', 'phrase', { alt: ['barooke aagatte'] }),
				w('barakke aagalla', 'can’t come', 'phrase', { alt: ['barooke aagalla'] }),
				w('aagatte', 'it’s possible; it works', 'phrase'),
				w('aagalla', 'not possible', 'phrase'),
				w('oodakke barutte', 'can read', 'phrase'),
				w('iiju', 'swimming', 'noun'),
				w('kaaru ooDisu', 'drive a car', 'phrase')
			],
			exercises: [
				choose(p('nange naaLe barakke aagalla', 'I can’t come tomorrow'), ['naanu naaLe barakke aagalla', 'nange naaLe baralla', 'nange naaLe barbeeDa'], {
					explain: 'Circumstantial “can’t” → dative + -kke aagalla.'
				}),
				choose(p('nange kaaru ooDisakke barutte', 'I know how to drive'), ['nange kaaru ooDisakke aagatte', 'naanu kaaru ooDistiini', 'nange kaaru beeku'], {
					explain: 'A learned skill “comes to” you: barutte.'
				}),
				fill('nimge kannaDa oodakke ___?', 'barutteyaa', ['barutteyaa', 'aagatteyaa', 'beekaa'], 'Can you read Kannada?'),
				fill('ivattu ___? — illa, naaLe aagatte', 'aagatteyaa', ['aagatteyaa', 'barutteyaa', 'beekaa'], 'Is today possible? — No, tomorrow works.'),
				transform('Make it negative', p('nange barakke aagatte', 'I can come'), p('nange barakke aagalla', 'I can’t come'), ['nange baralla', 'nange barakke aagilla']),
				transform('Make it negative', p('avrige iiju barutte', 'They can swim'), p('avrige iiju baralla', 'They can’t swim'), ['avrige iiju aagalla', 'avru iiju baralla']),
				build(p('kShamisi, nange ivattu barakke aagalla', 'Sorry, I can’t come today'), ['naanu', 'baralla']),
				build(p('nimge naaLe barakke aagattaa?', 'Can you come tomorrow?'), ['niivu', 'bartiini']),
				listen(p('adu aagalla', 'That’s not possible'), ['That’s not mine', 'I don’t know that', 'That’s fine']),
				say(p('nange iiju baralla', 'I can’t swim')),
				speak(p('nange naaLe barakke aagatte', 'I can come tomorrow')),
				speak(p('kShamisi, adu aagalla', 'Sorry, that’s not possible'))
			]
		}
	],
	drills: ['modals']
};
