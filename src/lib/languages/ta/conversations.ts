import type { Conversation, DrillGenerator, Rng } from '#lib/core/types.ts';
import { dialogue, line, you } from '#lib/core/authoring.ts';
import { conjugate, verbById } from './grammar/verbs.ts';
import { numberWord } from './grammar/nouns.ts';

const C = (id: string, theme: string, level: Conversation['level'], d: Conversation['dialogue'], credits?: string[]): Conversation => ({
	id,
	theme,
	level,
	dialogue: d,
	credits
});

export const conversations: Conversation[] = [
	C('tea-kadai', 'Everyday', 1, dialogue(
		'Tea at the corner shop',
		'A roadside tea kaDai, early evening.',
		line('Owner', 'enna veeNum, thambi?', 'What do you want, young man?', { note: 'thambi (“little brother”) is a friendly way to address a younger man.' }),
		you('oru Tii, sakkarai kammiyaa.', 'One tea, less sugar.', ['oru Tii, sakkarai jaasthiyaa.', 'oru Tii veeNDaam, sakkarai kammiyaa.']),
		line('Owner', 'biskaT veeNumaa?', 'Want biscuits?'),
		you('veeNDaam, Tii maTTum poodhum.', 'No, just tea is enough.', ['veeNum, Tii maTTum poodhum.', 'veeNDaam, Tii maTTum poodhumaa?']),
		line('Owner', 'patthu ruubaa.', 'Ten rupees.'),
		you('idhoo, eDutthukkoonga.', 'Here, take it.', ['idhoo, kuDunga.', 'idhoo, eDutthukkiTTeen.'])
	)),
	C('marina-directions', 'Out and about', 1, dialogue(
		'Finding Marina Beach',
		'You stop someone on the street.',
		you('mannichchiDunga, marinaa biich enga irukku?', 'Excuse me, where is Marina Beach?', ['mannichchiDunga, marinaa biich evLoo?', 'mannichchiDunga, marinaa biichchukku pooneen.']),
		line('Stranger', 'neeraa poonga, reNDaavadhu signalla valadhu pakkam thirumbunga.', 'Go straight, turn right at the second signal.'),
		you('evLoo duuram?', 'How far is it?', ['evLoo aachchu?', 'evLoo peeru?']),
		line('Stranger', 'naDandhu poonaa patthu nimisham.', 'Ten minutes if you walk.'),
		you('baS irukkaa?', 'Is there a bus?', ['baS irundhaa?', 'baS illaa?']),
		line('Stranger', 'irukku, aanaa naDandhu poonga, siikkiram aagum.', 'There is, but walk — it’s quicker.'),
		you('sari, romba nanRi!', 'OK, thanks a lot!', ['sari, romba mannichchiDunga!', 'veeNDaam, romba nanRi!'])
	)),
	C('auto-csk', 'Out and about', 2, dialogue(
		'Cricket talk in an auto',
		'The auto driver has the match commentary on. CSK played last night.',
		line('Driver', 'neetthu meeTch paatthiingaLaa saar?', 'Did you watch yesterday’s match, sir?'),
		you('aamaa, paattheen! romba nallaa irundhuchchu.', 'Yes, I watched it! It was great.', ['aamaa, paakkuReen! romba nallaa irundhuchchu.', 'illa, paattheen!']),
		line('Driver', 'visil pooDu!', 'Whistle podu!', { note: 'Chennai Super Kings fans’ famous cheer: “blow the whistle!”' }),
		you('visil pooDu!', 'Whistle podu!', ['visil pooDaadha!', 'visil pooTTeen!']),
		line('Driver', 'niinga endha Tiim saar?', 'Which team are you, sir?'),
		you('naan chennai, aanaa en frenDu bengaLuuru feen.', 'I’m Chennai, but my friend is a Bengaluru fan.', ['niinga chennai, aanaa en frenDu bengaLuuru feen.', 'naan chennaikku, aanaa en frenDu bengaLuuru feen.']),
		line('Driver', 'aiyoo! avarukku visil pooDunnu sollunga!', 'Oh no! Tell him “whistle podu”!'),
		you('sari, solReen!', 'OK, I’ll tell him!', ['sari, sonneen!', 'sari, sollunga!'])
	)),
	C('running-late', 'Problems & fixes', 2, dialogue(
		'Running late for a meeting',
		'Your phone rings while you’re stuck on Anna Salai.',
		line('Colleague', 'haloo, enga irukkiinga? miiTTing aarambichchiTTaanga.', 'Hello, where are you? They’ve started the meeting.'),
		you('mannichchiDunga, naan Traafikla irukkeen.', 'Sorry, I’m in traffic.', ['mannichchiDunga, naan Traafikukku irukkeen.', 'mannichchiDunga, naan Traafikla irundheen.']),
		line('Colleague', 'innum evLoo neeram aagum?', 'How much longer will it take?'),
		you('innum padhinanju nimisham aagum.', 'Another fifteen minutes.', ['innum padhinanju nimisham aachchu.', 'innum padhinanju maNi aagum.']),
		line('Colleague', 'sari, naanga aarambikkuRoom.', 'OK, we’ll start.'),
		you('sari, naan siikkiram vareen.', 'OK, I’ll come quickly.', ['sari, naan siikkiram vandheen.', 'sari, niinga siikkiram vaanga.'])
	)),
	C('rent-day', 'Problems & fixes', 2, dialogue(
		'Rent day',
		'The house owner knocks on your door.',
		line('Owner', 'vaNakkam, indha maasam vaaDagai kuDukkuRiingaLaa?', 'Hello, will you pay this month’s rent?'),
		you('aamaa, naaLaikku kuDukkuReen.', 'Yes, I’ll pay tomorrow.', ['aamaa, neetthu kuDukkuReen.', 'aamaa, naaLaikku kuDunga.']),
		line('Owner', 'sari. innoru vishayam, naaLaikku thaNNi varaadhu.', 'OK. One more thing: water won’t come tomorrow.'),
		you('een? enna aachchu?', 'Why? What happened?', ['yaaru? enna aachchu?', 'een? enna paNNiinga?']),
		line('Owner', 'paippu rippeer paNRaanga.', 'They’re repairing the pipe.'),
		you('sari, innikku thaNNi piDichchu vachchukkuReen.', 'OK, I’ll store some water today.', ['sari, innikku thaNNi piDichchu vachchukkiTTeen.', 'sari, neetthu thaNNi piDichchu vachchukkuReen.'])
	)),
	C('doctor', 'Problems & fixes', 2, dialogue(
		'At the clinic',
		'A neighbourhood doctor’s clinic.',
		line('Doctor', 'vaanga, uTkaarunga. enna prachchanai?', 'Come, sit. What’s the problem?'),
		you('enakku muuNu naaLaa kaaychchal, thoNDai valikkudhu.', 'I’ve had a fever for three days, and my throat hurts.', ['naan muuNu naaLaa kaaychchal, thoNDai valikkudhu.', 'enakku muuNu naaLukku kaaychchal, thoNDai valikkudhu.']),
		line('Doctor', 'thala valikkudhaa?', 'Does your head hurt?'),
		you('illa, thala valikkala.', 'No, my head doesn’t hurt.', ['illa, thala valikkudhu.', 'aamaa, thala valikkala.']),
		line('Doctor', 'indha maatthirai dhinamum reNDu vaaTTi saapDunga. niRaiya thaNNi kuDinga.', 'Take this tablet twice a day. Drink lots of water.'),
		you('sari DaakTar. evLoo naaL saapDaNum?', 'OK, doctor. For how many days should I take it?', ['sari DaakTar. evLoo naaL saapTeen?', 'sari DaakTar. evLoo ruubaa saapDaNum?']),
		line('Doctor', 'anju naaL.', 'Five days.')
	)),
	C('lunch-invite', 'People & plans', 1, dialogue(
		'Lunch with a colleague',
		'1 p.m. at the office.',
		line('Colleague', 'saapDa poolaamaa?', 'Shall we go and eat?'),
		you('poolaam! enga?', 'Let’s go! Where?', ['pooneen! enga?', 'pooga maaTTeen! enga?']),
		line('Colleague', 'pakkatthula oru pudhu hooTTal irukku. biriyaaNi suupparaa irukkum.', 'There’s a new restaurant nearby. The biryani is super.'),
		you('enakku biriyaaNi romba piDikkum!', 'I love biryani!', ['naan biriyaaNi romba piDikkum!', 'enakku biriyaaNi romba veeNDaam!']),
		line('Colleague', 'sari, anju nimishatthula kiLambalaam.', 'OK, let’s leave in five minutes.'),
		you('sari, indha iimeyil anuppiTTu vareen.', 'OK, I’ll send this email and come.', ['sari, indha iimeyil anuppineen vareen.', 'sari, indha iimeyil anuppiTTu vandheen.'])
	)),
	C('ooty-trip', 'People & plans', 3, dialogue(
		'Back from Ooty',
		'Monday morning, a friend wants to hear about your trip.',
		line('Friend', 'uuTTi Trip eppaDi irundhuchchu?', 'How was the Ooty trip?'),
		you('romba nallaa irundhuchchu! naanga Tii thooTTam paatthoom.', 'It was great! We saw tea gardens.', ['romba nallaa irukku! naanga Tii thooTTam paakkuRoom.', 'romba nallaa irundhuchchu! naanga Tii thooTTam paatthaanga.']),
		line('Friend', 'mazha irundhuchchaa?', 'Was there rain?'),
		you('aamaa, niRaiya mazha peydhuchchu. romba kuLiraa irundhuchchu.', 'Yes, it rained a lot. It was very cold.', ['aamaa, niRaiya mazha peyyudhu. romba kuLiraa irukku.', 'illa, niRaiya mazha peydhuchchu.']),
		line('Friend', 'aDuttha thaDava enna kuuTTiTTu poo!', 'Take me along next time!'),
		you('kaNDippaa! aDuttha maasam poolaam.', 'Definitely! Let’s go next month.', ['kaNDippaa! poona maasam poolaam.', 'kaNDippaa! aDuttha maasam pooneen.'])
	)),
	C('neighbour-family', 'People & plans', 1, dialogue(
		'The neighbour’s questions',
		'Your elderly neighbour is curious about your family.',
		line('Neighbour', 'unga viiTla yaaryaaru irukkaanga?', 'Who all lives at your home?'),
		you('naan, en thangachchi, appaa, ammaa.', 'Me, my younger sister, Dad and Mum.', ['niinga, en thangachchi, appaa, ammaa.', 'naan, en thangachchikku, appaa, ammaa.']),
		line('Neighbour', 'unga thangachchi enna paNRaa?', 'What does your sister do?'),
		you('ava kaaleejla paDikkuRaa.', 'She studies in college.', ['ava kaaleejla paDikkuRaan.', 'ava kaaleejukku paDikkuRaa.']),
		line('Neighbour', 'nalladhu. nyaayiRu viiTTukku vaanga, saapDalaam.', 'Good. Come over on Sunday, let’s eat together.'),
		you('kaNDippaa varoom, nanRi!', 'We’ll definitely come, thanks!', ['kaNDippaa vandhoom, nanRi!', 'kaNDippaa varaanga, nanRi!'])
	)),
	C('saree-t-nagar', 'Out and about', 3, dialogue(
		'A silk saree in T. Nagar',
		'You’re buying a gift for your mother.',
		line('Shopkeeper', 'vaanga meeDam, enna paakkuRiinga?', 'Come in, madam, what are you looking for?'),
		you('ammaavukku oru paTTu puDavai veeNum.', 'I want a silk saree for my mother.', ['ammaavooDa oru paTTu puDavai veeNum.', 'ammaavukku oru paTTu puDavai veeNDaam.']),
		line('Shopkeeper', 'idha paarunga, kaanchipuram paTTu. reNDaayiram ruubaa.', 'Look at this, Kanchipuram silk. Two thousand rupees.'),
		you('nallaa irukku, aanaa romba jaasthi. konjam kammi paNNunga.', 'It’s lovely, but too much. Reduce it a little.', ['nallaa illa, aanaa romba jaasthi. konjam kammi paNNunga.', 'nallaa irukku, aanaa romba kammi. konjam jaasthi paNNunga.']),
		line('Shopkeeper', 'aayiratthi eNNuuRu kuDunga.', 'Give eighteen hundred.'),
		you('aayiratthi ai_nuuRu thareen.', 'I’ll give fifteen hundred.', ['aayiratthi ai_nuuRu kuDunga.', 'aayiratthi ai_nuuRu thandheen.']),
		line('Shopkeeper', 'sari, ungaLukkaaga maTTum!', 'OK — only for you!')
	)),
	C(
		'film-punchlines',
		'Film-style',
		2,
		dialogue(
			'Movie night: quote the classics',
			'Friends are watching old Rajinikanth films and trading famous lines. Join in!',
			line('Friend', 'ippoo thalaivar sTailla oru Dayalaag sollu!', 'Now say a line in Thalaivar’s style!'),
			you('naan oru thaDava sonnaa, nuuRu thaDava sonna maadhiri!', 'If I say it once, it’s like saying it a hundred times!', ['naan oru thaDava sonneen, nuuRu thaDava sonna maadhiri!', 'naan nuuRu thaDava sonnaa, oru thaDava sonna maadhiri!'], {
				note: 'Rajinikanth, Baasha (1995). sonnaa = “if (I) say” — the conditional you learned in Joining ideas.'
			}),
			line('Friend', 'suuppar! innoNNu!', 'Super! Another one!'),
			you('en vazhi, thani vazhi!', 'My way is a way of its own!', ['un vazhi, thani vazhi!', 'en vazhikku, thani vazhi!'], { note: 'Rajinikanth, Padayappa (1999).' }),
			line('Cousin', 'aiyoo, ivan thollai thaangala!', 'Oh, I can’t stand this guy’s nonsense!'),
			you('enna koDumai saravaNan idhu?', 'What cruelty is this, Saravanan?', ['enna koDumai saravaNanukku idhu?', 'enna koDumai saravaNan idhaa?'], {
				note: 'Chandramukhi (2005) — now everyone’s jokey “seriously, what is this?”'
			}),
			line('Friend', 'hahaa! sari, paDam paakkalaam, vaa.', 'Haha! OK, let’s watch the film, come.')
		),
		['“Naan oru thaDava sonnaa…” — Baasha (1995)', '“En vazhi thani vazhi” — Padayappa (1999)', '“Enna koDumai Saravanan idhu?” — Chandramukhi (2005)']
	),
	C('film-hero-entry', 'Film-style', 2, dialogue(
		'Hero entry at the tea shop',
		'A mass-movie scene: your friend hypes your arrival at the tea shop. Play the hero!',
		line('Friend', 'paaru paaru! namma hiiroo vandhuTTaan!', 'Look, look! Our hero has arrived!'),
		you('amaidhiyaa iru! oru sTraangaana Tii kuDunga.', 'Calm down! One strong tea, please.', ['amaidhiyaa iru! oru sTraangaana Tii veeNDaam.', 'amaidhiyaa iru! oru sTraangaana Tii kuDuttheen.']),
		line('Tea master', 'hiiroo saarukku speshal Tii!', 'A special tea for the hero, sir!'),
		line('Friend', 'innikku enna plaan, baas?', 'What’s the plan today, boss?'),
		you('innikku yaarkiTTayum solla maaTTeen. naaLaikku ellaarukkum theriyum.', 'Today I won’t tell anyone. Tomorrow everyone will know.', ['innikku yaarkiTTayum sonneen. naaLaikku ellaarukkum theriyum.', 'innikku yaarkiTTayum solla maaTTeen. neetthu ellaarukkum theriyum.']),
		line('Friend', 'aiyoo, saspens!', 'Oh, the suspense!'),
		you('Tii suupparaa irukku. kaasu naaLaikku thareen!', 'The tea is super. I’ll pay tomorrow!', ['Tii suupparaa irukku. kaasu neetthu thareen!', 'Tii suupparaa irukku. kaasu naaLaikku kuDunga!']),
		line('Tea master', 'ellaa hiiroovum ippaDi thaan!', 'All heroes are like this!')
	)),
	C('film-home-late', 'Film-style', 2, dialogue(
		'Family drama: home late',
		'The classic film scene: 11 p.m., the door creaks, and Amma is waiting.',
		line('Amma', 'evLoo neeram aachchu theriyumaa? enga pooyirundha?', 'Do you know what time it is? Where had you gone?'),
		you('ammaa, naan frenDu viiTla irundheen.', 'Mum, I was at my friend’s house.', ['ammaa, naan frenDu viiTTukku irundheen.', 'ammaa, naan frenDu viiTla irukkeen.']),
		line('Amma', 'foon een eDukkala?', 'Why didn’t you pick up the phone?'),
		you('foon sailenTla irundhuchchu. mannichchiDu ammaa.', 'The phone was on silent. Sorry, Mum.', ['foon sailenTla irukku. mannichchiDu ammaa.', 'foon sailenTukku irundhuchchu. mannichchiDu ammaa.']),
		line('Amma', 'saapTiyaa?', 'Did you eat?'),
		you('illa ammaa, romba pasikkudhu.', 'No, Mum, I’m really hungry.', ['illa ammaa, naan romba pasi.', 'illa ammaa, romba pasikkuReen.']),
		line('Amma', 'sari, vaa saapDu. naaLaikku un appaakiTTa solReen!', 'Fine, come and eat. Tomorrow I’m telling your father!')
	))
];

// ---------------------------------------------------------------------------
// Random conversations, built from the grammar engine
// ---------------------------------------------------------------------------

const ITEMS = [
	{ r: 'thakkaaLi', en: 'tomatoes' },
	{ r: 'vengaayam', en: 'onions' },
	{ r: 'uruLaikkizhangu', en: 'potatoes' },
	{ r: 'vaazhaippazham', en: 'bananas' }
];
const AREAS = [
	{ dat: 'aDaiyaaRukku', loc: 'aDaiyaaRula', en: 'Adyar' },
	{ dat: 'Ti nagarukku', loc: 'Ti nagarla', en: 'T. Nagar' },
	{ dat: 'mayilaappuurukku', loc: 'mayilaappuurla', en: 'Mylapore' },
	{ dat: 'aNNaa nagarukku', loc: 'aNNaa nagarla', en: 'Anna Nagar' }
];
const PLACES = [
	{ dat: 'madhuraikku', loc: 'madhuraila', en: 'Madurai' },
	{ dat: 'en uurukku', loc: 'en uurla', en: 'my hometown' },
	{ dat: 'frenDu viiTTukku', loc: 'frenDu viiTla', en: 'a friend’s house' },
	{ dat: 'biichchukku', loc: 'biichla', en: 'the beach' }
];
const ACTIVITIES = [
	{ verb: 'paaru', obj: 'paDam', en: 'watch a film', past: 'watched a film' },
	{ verb: 'saapDu', obj: 'biriyaaNi', en: 'eat biryani', past: 'ate biryani' },
	{ verb: 'kuDi', obj: 'kaapi', en: 'drink coffee', past: 'drank coffee' },
	{ verb: 'vaangu', obj: 'puDavai', en: 'buy a saree', past: 'bought a saree' },
	{ verb: 'paDi', obj: 'thamizh', en: 'study Tamil', past: 'studied Tamil' }
];
const NAMES = ['priyaa', 'ravi', 'aleks', 'saaraa', 'raahul'];
const CITIES = [
	{ abl: 'dillileerundhu', dat: 'dillikku', en: 'Delhi' },
	{ abl: 'mumbaileerundhu', dat: 'mumbaikku', en: 'Mumbai' },
	{ abl: 'bengaLuurleerundhu', dat: 'bengaLuurukku', en: 'Bengaluru' },
	{ abl: 'lanDanleerundhu', dat: 'lanDanukku', en: 'London' }
];
const DIRS = [
	{ r: 'valadhu', en: 'right' },
	{ r: 'iDadhu', en: 'left' }
];

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
const other = <T>(rng: Rng, list: readonly T[], not: T) => rng.pick(list.filter((x) => x !== not));
/** “One” before a noun is oru, not oNNu. */
const count = (n: number) => (n === 1 ? 'oru' : numberWord(n));

type Scene = (rng: Rng) => Conversation['dialogue'];

const scenes: Scene[] = [
	(rng) => {
		const item = rng.pick(ITEMS);
		const q = 1 + rng.int(4);
		const price = 30 + 10 * rng.int(6);
		const lower = price - 10;
		return dialogue(
			'At the market',
			`You need ${q} kg of ${item.en}.`,
			line('Vendor', 'enna veeNum?', 'What do you need?'),
			you(`${count(q)} kiloo ${item.r} kuDunga.`, `${q} kg of ${item.en}, please.`, [`${count(q)} kiloo ${item.r} veeNDaam.`, `${count(q === 1 ? 2 : q - 1)} kiloo ${item.r} kuDunga.`]),
			line('Vendor', `kiloo ${numberWord(price)} ruubaa.`, `${price} rupees a kilo.`),
			you(`romba jaasthi. ${numberWord(lower)} thareen.`, `Too much. I’ll give ${lower}.`, [`romba kammi. ${numberWord(lower)} thareen.`, `romba jaasthi. ${numberWord(lower)} thandhaan.`]),
			line('Vendor', 'sari, eDutthukkoonga.', 'OK, take it.')
		);
	},
	(rng) => {
		const area = rng.pick(AREAS);
		const fare = 100 + 10 * rng.int(9);
		const offer = fare - 20;
		const dir = rng.pick(DIRS);
		return dialogue(
			'Taking an auto',
			`You need to get to ${area.en}.`,
			you(`${area.dat} varuviingaLaa?`, `Will you come to ${area.en}?`, [`${area.loc} varuviingaLaa?`, `${area.dat} vandhiingaLaa?`]),
			line('Driver', `${numberWord(fare)} ruubaa aagum.`, `It’ll be ${fare} rupees.`),
			you(`${numberWord(offer)} thareen.`, `I’ll give ${offer}.`, [`${numberWord(offer)} kuDunga.`, `${numberWord(offer)} thandheen.`]),
			line('Driver', 'sari, uTkaarunga.', 'OK, sit.'),
			you(`inga ${dir.r} pakkam thirumbunga.`, `Turn ${dir.en} here.`, [`inga ${other(rng, DIRS, dir).r} pakkam thirumbunga.`, `inga ${dir.r} pakkam thirumbineen.`])
		);
	},
	(rng) => {
		const place = rng.pick(PLACES);
		const act = rng.pick(ACTIVITIES);
		const v = verbById(act.verb);
		const good = rng.next() < 0.6;
		return dialogue(
			'What did you do yesterday?',
			'A friend catches up with you.',
			line('Friend', 'neetthu enna paNNa?', 'What did you do yesterday?'),
			you(
				`neetthu ${place.dat} pooneen. anga ${act.obj} ${conjugate(v, 'past', '1s')}.`,
				`Yesterday I went to ${place.en}. I ${act.past} there.`,
				[
					`neetthu ${place.dat} pooReen. anga ${act.obj} ${conjugate(v, 'present', '1s')}.`,
					`neetthu ${place.loc} pooneen. anga ${act.obj} ${conjugate(v, 'past', '1s')}.`
				]
			),
			line('Friend', 'appaDiyaa! nallaa irundhuchchaa?', 'Really! Was it good?'),
			good
				? you('aamaa, romba nallaa irundhuchchu.', 'Yes, it was really good.', ['aamaa, romba nallaa irukku.', 'aamaa, romba nallaa irukkum.'])
				: you('illa, konjam boor aDichchudhu.', 'No, it was a bit boring.', ['illa, konjam boor aDikkudhu.', 'illa, konjam boor aDikkum.'])
		);
	},
	(rng) => {
		const place = rng.pick(PLACES);
		const act = rng.pick(ACTIVITIES);
		const v = verbById(act.verb);
		const h = 1 + rng.int(12);
		return dialogue(
			'Plans for tomorrow',
			'A friend asks what you’re up to.',
			line('Friend', 'naaLaikku enna paNRa?', 'What are you doing tomorrow?'),
			you(
				`naaLaikku ${place.dat} pooyi ${act.obj} ${conjugate(v, 'present', '1s')}.`,
				`Tomorrow I’ll go to ${place.en} and ${act.en}.`,
				[
					`naaLaikku ${place.dat} pooyi ${act.obj} ${conjugate(v, 'past', '1s')}.`,
					`naaLaikku ${place.dat} pooyi ${act.obj} ${conjugate(v, 'present', '3m')}.`
				]
			),
			line('Friend', 'naanum vareen!', 'I’ll come too!'),
			you(`sari, ${count(h)} maNikku paakkalaam.`, `OK, let’s meet at ${h} o’clock.`, [`sari, ${count(h)} maNikku paatthoom.`, `sari, ${count(h)} maNila paakkalaam.`])
		);
	},
	(rng) => {
		const name = rng.pick(NAMES);
		const city = rng.pick(CITIES);
		return dialogue(
			'Meeting someone new',
			'At a friend’s party.',
			line('Guest', 'vaNakkam! unga peeru enna?', 'Hello! What’s your name?'),
			you(`en peeru ${name}.`, `My name is ${cap(name)}.`, [`unga peeru ${name}.`, 'en peeru enna?']),
			line('Guest', 'niinga engeerundhu variinga?', 'Where are you from?'),
			you(`naan ${city.abl} vareen.`, `I’m from ${city.en}.`, [`naan ${city.dat} vareen.`, `naan ${city.abl} varaan.`]),
			line('Guest', 'thamizh katthukkiTTu irukkiingaLaa?', 'Are you learning Tamil?'),
			you('aamaa, konjam konjam katthukkiTTu irukkeen.', 'Yes, I’m learning a little.', ['aamaa, konjam konjam katthukkiTTu irukkiinga.', 'aamaa, konjam konjam katthukkiTTu irukku.'])
		);
	}
];

export const talkDrill: DrillGenerator = {
	id: 'talk-random',
	title: 'Random conversations',
	description: 'Endless everyday scenes — market, auto, weekend, plans, meeting people — with fresh details every time.',
	generate(rng, count) {
		return Array.from({ length: count }, () => rng.pick(scenes)(rng));
	}
};
