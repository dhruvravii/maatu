import type { ReadingCourse, ReadingLetter } from '#lib/core/types.ts';
import { ex, h, list, p, para, tip } from '#lib/core/authoring.ts';

const L = (glyph: string, roman: string, hint: string, unlocks?: string): ReadingLetter => ({ glyph, roman, hint, unlocks });

/**
 * Tamil reading course. Order follows the usual primer sequence (uyir → mei → uyirmei),
 * reshuffled so useful words become readable as early as possible.
 */
export const reading: ReadingCourse = {
	intro: [
		h('How Tamil script works'),
		list(
			'**12 vowels** (உயிர் “life”) and **18 consonants** (மெய் “body”). Together they make the 216 combined letters (உயிர்மெய் “life-body”) — but you only need the consonants plus a handful of vowel *signs*.',
			'A consonant on its own carries a built-in **a**: க = ka. A vowel sign changes it: கா kaa, கி ki, கு ku…',
			'A dot on top (புள்ளி, *pulli*) removes the vowel: க் = k. Tamil writes clusters this way — no stacked letters like Kannada or Hindi.',
			'One letter covers related sounds: க is k, g or h; ச is ch, s or j; த is t or d. Position tells you which — the course shows you.',
			'Signs for e, ee and ai (ெ ே ை) are written *before* the consonant but read *after* it: கெ = ke.'
		),
		tip('You’ll read spoken Tamil first (the words you already know), then switch to written Tamil — signs, menus and notices — in the last stage.'),
		para('Each stage unlocks a few letters. Practice words only use letters you’ve learned. Finished letters join your Review deck.')
	],
	stages: [
		{
			id: 'first',
			title: 'First letters',
			subtitle: 'அ ஆ ப ம, the long-a sign, and the dot',
			notes: [
				para('Two vowels and two consonants are enough for your first words. ப and ம carry a built-in **a**; add ா to make it long.'),
				ex(p('ammaa', 'mother'), p('appaa', 'father'), p('aamaa', 'yes')),
				tip('The dot (pulli) on ம் means “m with no vowel” — that’s how ம்ம and ப்ப double up.')
			],
			letters: [
				L('அ', 'a', 'short a, as in “about”'),
				L('ஆ', 'aa', 'long a, as in “father”'),
				L('ப', 'pa', 'p (b between vowels after m: அம்பா)'),
				L('ம', 'ma', 'm'),
				L('பா', 'paa', 'the sign ா after a consonant makes a long aa', 'ா'),
				L('ம்', 'm', 'the dot (pulli) removes the vowel: ம் = m', '்')
			],
			words: [p('ammaa', 'mother'), p('appaa', 'father'), p('maamaa', 'uncle'), p('paappaa', 'baby'), p('aamaa', 'yes')]
		},
		{
			id: 'i-u',
			title: 'i, u and the first workhorses',
			subtitle: 'இ ஈ உ ஊ, their signs, and க த',
			notes: [
				para('The i and u vowels, plus their signs. The u-signs (ு ூ) change shape a little depending on the consonant — learn them by sight: கு கூ, து தூ, பு பூ, மு மூ.'),
				para('க is k at the start of a word, g after ங, and often a soft h between vowels. த is t at the start, d (written dh in our romanization) between vowels.'),
				ex(p('idhu', 'this'), p('kaapi', 'coffee'), p('puu', 'flower'))
			],
			letters: [
				L('இ', 'i', 'short i, as in “sit”'),
				L('ஈ', 'ii', 'long ee, as in “see”'),
				L('உ', 'u', 'short u, as in “put”'),
				L('ஊ', 'uu', 'long oo, as in “food”'),
				L('க', 'ka', 'k / g / h by position'),
				L('த', 'tha', 'dental t (tongue on teeth) / d between vowels'),
				L('கி', 'ki', 'the sign ி makes short i', 'ி'),
				L('கீ', 'kii', 'the sign ீ makes long ii', 'ீ'),
				L('கு', 'ku', 'the sign ு makes short u (shape varies: து பு மு)', 'ு'),
				L('கூ', 'kuu', 'the sign ூ makes long uu (shape varies: தூ பூ மூ)', 'ூ')
			],
			words: [p('idhu', 'this'), p('adhu', 'that'), p('kaapi', 'coffee'), p('puu', 'flower'), p('patthu', 'ten'), p('thaatthaa', 'grandfather'), p('kaadhu', 'ear'), p('muukku', 'nose'), p('katthi', 'knife')]
		},
		{
			id: 'e-ai',
			title: 'e, ai and the retroflex sounds',
			subtitle: 'எ ஏ ஐ, the signs that sit in front, and ட ண ச',
			notes: [
				para('The e, ee and ai signs are written **before** the consonant: கெ ke, கே kee, கை kai. Read the consonant first anyway.'),
				para('ட and ண are retroflex (tongue curled back). ச is s between vowels or at the start (சரி sari), ch when doubled (ச்ச).'),
				ex(p('saappaaDu', 'food'), p('kaDai', 'shop'), p('thaNNi', 'water'))
			],
			letters: [
				L('எ', 'e', 'short e'),
				L('ஏ', 'ee', 'long ee, as in “cake”'),
				L('ஐ', 'ai', 'ai, as in “aisle”; said -a/-e at the end of words'),
				L('ட', 'Ta', 'retroflex T / D'),
				L('ண', 'Na', 'retroflex N'),
				L('ச', 'sa', 's / ch / j by position'),
				L('கெ', 'ke', 'ெ before the consonant = short e', 'ெ'),
				L('கே', 'kee', 'ே before the consonant = long ee', 'ே'),
				L('கை', 'kai', 'ை before the consonant = ai', 'ை')
			],
			words: [p('saappaaDu', 'food'), p('kaDai', 'shop'), p('thaNNi', 'water'), p('eTTu', 'eight'), p('paaTTi', 'grandmother'), p('Tii', 'tea'), p('meesai', 'table'), p('kai', 'hand'), p('kaasu', 'money'), p('saadham', 'cooked rice')]
		},
		{
			id: 'o-n-r-l',
			title: 'o, the two n’s, r and l',
			subtitle: 'ஒ ஓ, the wrap-around signs, ந ன ர ல',
			notes: [
				para('The o-signs wrap around the consonant: கொ ko, கோ koo (ெ…ா and ே…ா).'),
				para('Tamil has two n letters you’ll see constantly: **ந** starts words and comes before த; **ன** is used everywhere else. நான் (naan, “I”) has both.'),
				ex(p('naan', 'I'), p('enna', 'what'), p('romba', 'very'))
			],
			letters: [
				L('ஒ', 'o', 'short o'),
				L('ஓ', 'oo', 'long oo, as in “go”'),
				L('ந', 'na', 'n at the start of words and before த'),
				L('ன', 'na', 'n everywhere else (ன் at the end of words)'),
				L('ர', 'ra', 'r, lightly tapped'),
				L('ல', 'la', 'plain l'),
				L('கொ', 'ko', 'ொ wraps around = short o', 'ொ'),
				L('கோ', 'koo', 'ோ wraps around = long oo', 'ோ')
			],
			words: [p('naan', 'I'), p('nii', 'you'), p('poo', 'go'), p('enna', 'what'), p('sari', 'OK'), p('illa', 'no'), p('nallaa', 'well'), p('romba', 'very'), p('naalu', 'four'), p('reNDu', 'two'), p('paal', 'milk'), p('dhoosai', 'dosa'), p('oNNu', 'one')]
		},
		{
			id: 'tamil-sounds',
			title: 'The sounds of Tamil',
			subtitle: 'வ ய ழ ள ற ங ஞ — including the famous ழ',
			notes: [
				para('The last native consonants, including the three that make Tamil sound Tamil: **ழ** (zh), **ள** (retroflex L) and **ற** (R).'),
				para('ங and ஞ appear before க and ச: எங்க (enga), கொஞ்சம் (konjam). ன்ற reads “ndr” (நன்றி nandri), ற்ற reads “ttr”.'),
				ex(p('thamizh', 'Tamil'), p('vaNakkam', 'hello'), p('nanRi', 'thank you'))
			],
			letters: [
				L('வ', 'va', 'v / w'),
				L('ய', 'ya', 'y'),
				L('ழ', 'zha', 'the Tamil zh: tongue curled far back, hovering'),
				L('ள', 'La', 'retroflex L'),
				L('ற', 'Ra', 'firm r; ற்ற = “ttr”, ன்ற = “ndr”'),
				L('ங', 'nga', 'ng, before க: எங்க enga'),
				L('ஞ', 'nya', 'ny, before ச: கொஞ்சம் konjam')
			],
			words: [p('vaNakkam', 'hello'), p('vaa', 'come'), p('vaanga', 'please come'), p('thamizh', 'Tamil'), p('nanRi', 'thank you'), p('eezhu', 'seven'), p('viiDu', 'house'), p('aaRu', 'six'), p('konjam', 'a little'), p('anju', 'five'), p('enga', 'where'), p('pazham', 'fruit'), p('yaaru', 'who'), p('theriyum', 'I know'), p('veeNum', 'want'), p('naaLaikku', 'tomorrow')]
		},
		{
			id: 'grantha',
			title: 'Borrowed letters',
			subtitle: 'ஜ ஷ ஸ ஹ and ஃ — for Sanskrit and English words',
			notes: [
				para('The *grantha* letters write sounds from Sanskrit and English. You’ll meet them in names, loanwords and everyday words like ஜாஸ்தி (too much).'),
				para('ஃ (*aaytham*) before ப writes the f in English words: ஃபோன் (phone).')
			],
			letters: [
				L('ஜ', 'ja', 'j'),
				L('ஷ', 'sha', 'sh (retroflex)'),
				L('ஸ', 'Sa', 's, mostly in loanwords and before consonants'),
				L('ஹ', 'ha', 'h'),
				L('ஃப', 'fa', 'ஃ + ப = f', 'ஃ')
			],
			words: [p('jaasthi', 'too much'), p('bas', 'bus'), p('kashTam', 'difficult'), p('haloo', 'hello (phone)'), p('skuul', 'school'), p('foon', 'phone'), p('santhoosham', 'happiness'), p('juus', 'juice')]
		},
		{
			id: 'written',
			title: 'Reading real Tamil',
			subtitle: 'Signs, notices and written verb forms',
			written: true,
			notes: [
				para('Everything printed — signs, menus, newspapers — is in *written* Tamil. Nouns mostly look familiar; verbs are longer: written {{varugiReen}} = spoken {{vareen}}.'),
				ex(
					p('naan vareen', 'I’m coming', { formal: 'naan varugiReen' }),
					p('saapTiingaLaa?', 'Have you eaten?', { formal: 'saappiTTiirgaLaa?' })
				),
				tip('After answering, the app shows the spoken equivalent — read written, say spoken.')
			],
			letters: [],
			words: [
				p('uLLa', 'entrance', { formal: 'nuzhaivu' }),
				p('veLiya', 'exit', { formal: 'veLiyee' }),
				p('baathruum', 'toilet', { formal: 'kazhippaRai' }),
				p('hooTTal', 'restaurant', { formal: 'uNavagam' }),
				p('marundhu kaDai', 'pharmacy', { formal: 'marundhagam' }),
				p('baS sTaanD', 'bus station', { formal: 'peerundhu nilaiyam' }),
				p('thaLLu', 'push', { formal: 'thaLLu' }),
				p('izhu', 'pull', { formal: 'izhu' }),
				p('thoRandhirukku', 'open', { formal: 'thiRandhirukkiRadhu' }),
				p('muuDiyirukku', 'closed', { formal: 'muuDappaTTuLLadhu' }),
				p('naan vareen', 'I’m coming', { formal: 'naan varugiReen' }),
				p('enga pooRiinga?', 'Where are you going?', { formal: 'engee poogiRiirgaL?' }),
				p('mazha varudhu', 'It’s raining', { formal: 'mazhai peygiRadhu' }),
				p('nanRi, thirumbi vaanga', 'Thank you, come again', { formal: 'nanRi, miiNDum varuga' })
			]
		}
	]
};
