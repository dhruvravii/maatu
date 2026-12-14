import type { Conversation, DrillGenerator, Rng } from '#lib/core/types.ts';
import { dialogue, line, you } from '#lib/core/authoring.ts';
import { conjugate, verbById } from './grammar/verbs.ts';
import { numberWord } from './grammar/nouns.ts';

const C = (id: string, theme: string, level: Conversation['level'], d: Conversation['dialogue']): Conversation => ({ id, theme, level, dialogue: d });

export const conversations: Conversation[] = [
	C('darshini-coffee', 'Everyday', 1, dialogue(
		'Filter coffee at a darshini',
		'A busy darshini near your office, 8 a.m.',
		line('Cashier', 'eenu beeku saar?', 'What would you like, sir?'),
		you('ondu kaafi, ondu masaale doose.', 'One coffee, one masala dosa.', ['ondu kaafi beeDa, ondu masaale doose.', 'ondu kaafi tinde, ondu masaale doose.']),
		line('Cashier', 'sakkare haakbeekaa?', 'Should I put sugar?'),
		you('swalpa kammi haaki.', 'Put a little less, please.', ['swalpa jaasti haaki.', 'swalpa kammi haakide.'], { note: 'haaku = put; haaki = please put.' }),
		line('Cashier', 'aravattu ruupaayi.', 'Sixty rupees.'),
		you('idu tagoLLi.', 'Here, take this.', ['idu koDi.', 'idu tagoNDe.']),
		line('Cashier', 'idu nimma chillare.', 'Here’s your change.'),
		you('dhanyavaada!', 'Thanks!', ['kShamisi!', 'beeDa!'])
	)),
	C('lalbagh-directions', 'Out and about', 1, dialogue(
		'Lost near Lalbagh',
		'You stop someone on the pavement.',
		you('kShamisi, laalbaag elli ide?', 'Excuse me, where is Lalbagh?', ['kShamisi, laalbaag eShTu?', 'kShamisi, laalbaagige hoode.']),
		line('Stranger', 'illinda neeravaagi hoogi, eraDneeya signalalli balakke tirugi.', 'Go straight from here and turn right at the second signal.'),
		you('eShTu duura?', 'How far is it?', ['eShTu aaytu?', 'eShTu jana?']),
		line('Stranger', 'naDkoNDu hoodre hattu nimiSha.', 'Ten minutes if you walk.'),
		you('bassu ideyaa?', 'Is there a bus?', ['bassu idde?', 'bassu allaa?']),
		line('Stranger', 'ide, aadre naDkoNDu hoogi, beega aagatte.', 'There is, but walk — it’s quicker.'),
		you('sari, tumba dhanyavaada!', 'OK, thanks a lot!', ['sari, tumba kShamisi!', 'beeDa, tumba dhanyavaada!'])
	)),
	C('auto-cricket', 'Out and about', 2, dialogue(
		'Cricket talk in an auto',
		'The auto driver has the radio on. RCB played last night.',
		line('Driver', 'ninne myaach nooDidraa saar?', 'Did you watch yesterday’s match, sir?'),
		you('houdu, nooDide! tumba chennaagittu.', 'Yes, I watched it! It was great.', ['houdu, nooDtiini! tumba chennaagittu.', 'illa, nooDide!']),
		line('Driver', 'ee saala kap namde!', 'This year the cup is ours!', { note: 'The famous slogan of Bengaluru’s IPL fans.' }),
		you('houdu, ee saala kap namde!', 'Yes, this year the cup is ours!', ['houdu, ninne kap namde!', 'illa, ee saala kap beeDa!']),
		line('Driver', 'niivu yaava Tiim saar?', 'Which team are you, sir?'),
		you('naanu bengaLuuru, aadre nanna sneehita chennai fyaan.', 'I’m Bengaluru, but my friend is a Chennai fan.', ['niivu bengaLuuru, aadre nanna sneehita chennai fyaan.', 'naanu bengaLuurige, aadre nanna sneehita chennai fyaan.']),
		line('Driver', 'ayyoo! avrige heeLi, ee saala kap namde anta!', 'Oh no! Tell him: this year the cup is ours!'),
		you('sari, heeLtiini!', 'OK, I’ll tell him!', ['sari, heeLide!', 'sari, heeLtaane!'])
	)),
	C('running-late', 'Problems & fixes', 2, dialogue(
		'Running late for a meeting',
		'Your phone rings while you’re stuck on Outer Ring Road.',
		line('Colleague', 'haloo, elli iddiira? miiTing shuru aaytu.', 'Hello, where are you? The meeting has started.'),
		you('kShamisi, naanu Traafikalli iddiini.', 'Sorry, I’m in traffic.', ['kShamisi, naanu Traafikige iddiini.', 'kShamisi, naanu Traafikalli idde.']),
		line('Colleague', 'innu eShTu hottu aagatte?', 'How much longer will it take?'),
		you('innu hadinaidu nimiSha aagatte.', 'Another fifteen minutes.', ['innu hadinaidu nimiSha aaytu.', 'innu hadinaidu gaNTe aagatte.']),
		line('Colleague', 'sari, naavu shuru maaDtiivi.', 'OK, we’ll start.'),
		you('sari, naanu beega bartiini.', 'OK, I’ll come quickly.', ['sari, naanu beega bande.', 'sari, niivu beega banni.'])
	)),
	C('rent-day', 'Problems & fixes', 2, dialogue(
		'Rent day',
		'Your landlord knocks on the door.',
		line('Landlord', 'namaskaara, ee tingaLu baaDige koDtiiraa?', 'Hello, will you give this month’s rent?'),
		you('houdu, naaLe koDtiini.', 'Yes, I’ll give it tomorrow.', ['houdu, ninne koDtiini.', 'houdu, naaLe koDi.']),
		line('Landlord', 'sari. innondu viShaya, naaLe niiru baralla.', 'OK. One more thing: there’ll be no water tomorrow.'),
		you('yaake? eenu aaytu?', 'Why? What happened?', ['yaaru? eenu aaytu?', 'yaake? eenu maaDide?']),
		line('Landlord', 'paip ripeeri maaDtaare.', 'They’re repairing the pipe.'),
		you('sari, ivattu niiru tumbistiini.', 'OK, I’ll fill up water today.', ['sari, ivattu niiru tumbiside.', 'sari, ninne niiru tumbistiini.'])
	)),
	C('doctor', 'Problems & fixes', 2, dialogue(
		'At the clinic',
		'A neighbourhood doctor’s clinic.',
		line('Doctor', 'banni, kuutkoLLi. eenu tondre?', 'Come, sit. What’s the trouble?'),
		you('nange muuru dinadinda jvara ide, matte gaNTalu nooyutte.', 'I’ve had a fever for three days, and my throat hurts.', ['naanu muuru dinadinda jvara iddiini, matte gaNTalu nooyutte.', 'nange muuru dinakke jvara ide, matte gaNTalu nooyutte.']),
		line('Doctor', 'tale nooyuttaa?', 'Does your head hurt?'),
		you('illa, tale nooyalla.', 'No, my head doesn’t hurt.', ['illa, tale nooyutte.', 'alla, tale nooyalla.']),
		line('Doctor', 'ii maatre dina eraDu sala tagoLLi. tumba niiru kuDiyiri.', 'Take this tablet twice a day. Drink lots of water.'),
		you('sari, DaakTre. eShTu dina tagoLbeeku?', 'OK, doctor. For how many days should I take it?', ['sari, DaakTre. eShTu dina tagoNDe?', 'sari, DaakTre. eShTu ruupaayi tagoLbeeku?']),
		line('Doctor', 'aidu dina.', 'Five days.')
	)),
	C('lunch-invite', 'People & plans', 1, dialogue(
		'Lunch with a colleague',
		'1 p.m. at the office.',
		line('Colleague', 'uuTakke hoogooNaa?', 'Shall we go for lunch?'),
		you('hoogooNa! elli?', 'Let’s go! Where?', ['hoode! elli?', 'hoogalla! elli?']),
		line('Colleague', 'pakkadalli ondu hosa hooTel ide. biriyaani tumba chennaagirutte.', 'There’s a new restaurant nearby. The biryani is really good.'),
		you('nange biriyaani tumba iShTa!', 'I love biryani!', ['naanu biriyaani tumba iShTa!', 'nange biriyaani tumba beeDa!']),
		line('Colleague', 'sari, aidu nimiShadalli horaDooNa.', 'OK, let’s leave in five minutes.'),
		you('sari, ii iimeel kaLsi bartiini.', 'OK, I’ll send this email and come.', ['sari, ii iimeel kaLside bartiini.', 'sari, ii iimeel kaLsi bande.'])
	)),
	C('coorg-trip', 'People & plans', 3, dialogue(
		'Back from Coorg',
		'Monday morning, a friend wants to hear about your trip.',
		line('Friend', 'koDagu Trip heegittu?', 'How was the Coorg trip?'),
		you('tumba chennaagittu! naavu kaafi tooTa nooDidvi.', 'It was great! We saw coffee plantations.', ['tumba chennaagide! naavu kaafi tooTa nooDtiivi.', 'tumba chennaagittu! naavu kaafi tooTa nooDidru.']),
		line('Friend', 'maLe ittaa?', 'Was there rain?'),
		you('houdu, tumba maLe bantu. tumba chaLi ittu.', 'Yes, it rained a lot. It was very cold.', ['houdu, tumba maLe barutte. tumba chaLi ide.', 'illa, tumba maLe bantu.']),
		line('Friend', 'mundina sala nannannuu karkoNDu hoogu!', 'Take me along next time!'),
		you('khaNDita! mundina tingaLu hoogooNa.', 'Definitely! Let’s go next month.', ['khaNDita! kaLeda tingaLu hoogooNa.', 'khaNDita! mundina tingaLu hoode.'])
	)),
	C('neighbour-family', 'People & plans', 1, dialogue(
		'The neighbour’s questions',
		'Your elderly neighbour is curious about your family.',
		line('Neighbour', 'nimma maneli yaaryaaru idaare?', 'Who all lives at your home?'),
		you('naanu, nanna tangi matte nanna appa amma.', 'Me, my younger sister and my parents.', ['niivu, nanna tangi matte nanna appa amma.', 'naanu, nanna tangige matte nanna appa amma.']),
		line('Neighbour', 'nimma tangi eenu maaDtaaLe?', 'What does your sister do?'),
		you('avLu kaaleejalli oodtaaLe.', 'She studies in college.', ['avLu kaaleejalli oodtaane.', 'avLu kaaleejige oodtaaLe.']),
		line('Neighbour', 'oLLedu. bhaanuvaara manege banni, uuTa maaDooNa.', 'Good. Come over on Sunday, let’s have a meal.'),
		you('khaNDita bartiivi, dhanyavaada!', 'We’ll definitely come, thanks!', ['khaNDita bandvi, dhanyavaada!', 'khaNDita bartaare, dhanyavaada!'])
	)),
	C('saree-commercial-street', 'Out and about', 3, dialogue(
		'A silk saree on Commercial Street',
		'You’re buying a gift for your mother.',
		line('Shopkeeper', 'banni meeDam, eenu nooDtiddiira?', 'Come in, madam, what are you looking for?'),
		you('ammange ondu reeShme siire beeku.', 'I want a silk saree for my mother.', ['ammana ondu reeShme siire beeku.', 'ammange ondu reeShme siire beeDa.']),
		line('Shopkeeper', 'idu nooDi, maisuuru silku. eraDu saavira ruupaayi.', 'Look at this, Mysore silk. Two thousand rupees.'),
		you('chennaagide, aadre tumba jaasti. swalpa kammi maaDi.', 'It’s lovely, but too much. Reduce it a little.', ['chennaagilla, aadre tumba jaasti. swalpa kammi maaDi.', 'chennaagide, aadre tumba kammi. swalpa jaasti maaDi.']),
		line('Shopkeeper', 'saavirada enTnuuru koDi.', 'Give eighteen hundred.'),
		you('saavirada ainuuru koDtiini.', 'I’ll give fifteen hundred.', ['saavirada ainuuru koDi.', 'saavirada ainuuru koTTe.']),
		line('Shopkeeper', 'sari, nimge maatra!', 'OK — only for you!')
	)),
	C('missed-bus', 'Problems & fixes', 1, dialogue(
		'Missed the bus',
		'You reach the bus stop just a little too late.',
		you('kShamisi, hosuur rooD bassu hooytaa?', 'Excuse me, has the Hosur Road bus left?', ['kShamisi, hosuur rooD bassu hoogtiini?', 'kShamisi, hosuur rooDige bassu hooytaa?']),
		line('Commuter', 'houdu, aidu nimiSha munche hooytu.', 'Yes, it left five minutes ago.'),
		you('mundina bassu yaavaaga barutte?', 'When does the next bus come?', ['mundina bassu yaavaaga bantu?', 'mundina bassu yaaru barutte?']),
		line('Commuter', 'innu hattu nimiShakke barutte.', 'It’ll come in ten minutes.'),
		you('sari, kaaytiini. dhanyavaada.', 'OK, I’ll wait. Thanks.', ['sari, kaayde. dhanyavaada.', 'sari, kaayiri. dhanyavaada.'])
	)),
	C('film-hero-entry', 'Film-style', 2, dialogue(
		'Hero entry at the tea stall',
		'A mass-movie scene: your friend hypes your arrival at the tea stall. Play the hero!',
		line('Friend', 'nooDi, nooDi! namma hiiroo bandaa!', 'Look, look! Our hero has arrived!'),
		you('shaanta! ondu sTraang Tii koDi.', 'Calm down! One strong tea, please.', ['shaanta! ondu sTraang Tii beeDa.', 'shaanta! ondu sTraang Tii koTTe.']),
		line('Tea seller', 'hiiroo saaheebrige speshal Tii!', 'A special tea for the hero, sir!'),
		line('Friend', 'ivattu eenu plaan, baas?', 'What’s the plan today, boss?'),
		you('ivattu yaariguu heeLalla. naaLe ellariguu gottaagutte.', 'Today I won’t tell anyone. Tomorrow everyone will know.', ['ivattu yaariguu heeLide. naaLe ellariguu gottaagutte.', 'ivattu yaariguu heeLalla. ninne ellariguu gottaagittu.']),
		line('Friend', 'ayyoo, saspens!', 'Oh, the suspense!'),
		you('Tii chennaagide. duDDu naaLe koDtiini!', 'The tea is good. I’ll pay tomorrow!', ['Tii chennaagide. duDDu ninne koDtiini!', 'Tii chennaagide. duDDu naaLe koDi!']),
		line('Tea seller', 'ellaa hiiroogaLuu heegee!', 'All heroes are like this!')
	)),
	C('film-home-late', 'Film-style', 2, dialogue(
		'Family drama: home late',
		'The classic film scene: 11 p.m., the door creaks, and Amma is waiting.',
		line('Amma', 'eShTu hottaaytu gottaa? ellige hoogidde?', 'Do you know what time it is? Where had you gone?'),
		you('amma, naanu sneehitana maneli idde.', 'Mum, I was at my friend’s house.', ['amma, naanu sneehitana manege idde.', 'amma, naanu sneehitana maneli iddiini.']),
		line('Amma', 'foonu yaake ettalilla?', 'Why didn’t you pick up the phone?'),
		you('foonu sailenTalli ittu. kShamisi amma.', 'The phone was on silent. Sorry, Mum.', ['foonu sailenTalli ide. kShamisi amma.', 'foonu sailenTige ittu. kShamisi amma.']),
		line('Amma', 'uuTa maaDidyaa?', 'Did you eat?'),
		you('illa amma, tumba hasivu aagtide.', 'No, Mum, I’m really hungry.', ['illa amma, naanu tumba hasivu.', 'illa amma, tumba hasivu aagtaane.']),
		line('Amma', 'sari, baa, uuTa maaDu. naaLe ninna appange heeLtiini!', 'Fine, come and eat. Tomorrow I’m telling your father!')
	))
];

// ---------------------------------------------------------------------------
// Random conversations, built from the grammar engine
// ---------------------------------------------------------------------------

const ITEMS = [
	{ r: 'TomyaaTo', en: 'tomatoes' },
	{ r: 'iiruLLi', en: 'onions' },
	{ r: 'aaluugeDDe', en: 'potatoes' },
	{ r: 'baaLehaNNu', en: 'bananas' }
];
const AREAS = [
	{ dat: 'jayanagarakke', loc: 'jayanagaradalli', en: 'Jayanagar' },
	{ dat: 'indiraanagarakke', loc: 'indiraanagaradalli', en: 'Indiranagar' },
	{ dat: 'kooramangalakke', loc: 'kooramangaladalli', en: 'Koramangala' },
	{ dat: 'malleeshvarakke', loc: 'malleeshvaradalli', en: 'Malleshwaram' }
];
const PLACES = [
	{ dat: 'maisuurige', loc: 'maisuuralli', en: 'Mysuru' },
	{ dat: 'nanna uurige', loc: 'nanna uuralli', en: 'my hometown' },
	{ dat: 'sneehitana manege', loc: 'sneehitana maneli', en: 'a friend’s house' },
	{ dat: 'kabban paarkige', loc: 'kabban paarkalli', en: 'Cubbon Park' }
];
const ACTIVITIES = [
	{ verb: 'nooDu', obj: 'sinimaa', en: 'watch a film', past: 'watched a film' },
	{ verb: 'maaDu', obj: 'uuTa', en: 'have a meal', past: 'had a meal' },
	{ verb: 'kuDi', obj: 'kaafi', en: 'drink coffee', past: 'drank coffee' },
	{ verb: 'aaDu', obj: 'krikeT', en: 'play cricket', past: 'played cricket' },
	{ verb: 'tinnu', obj: 'doose', en: 'eat dosa', past: 'ate dosa' }
];
const NAMES = ['priyaa', 'ravi', 'aleks', 'saaraa', 'raahul'];
const CITIES = [
	{ abl: 'dilliyinda', dat: 'dillige', en: 'Delhi' },
	{ abl: 'mumbaiyinda', dat: 'mumbaige', en: 'Mumbai' },
	{ abl: 'chennaiyinda', dat: 'chennaige', en: 'Chennai' },
	{ abl: 'lanDaninda', dat: 'lanDanige', en: 'London' }
];
const DIRS = [
	{ r: 'balakke', en: 'right' },
	{ r: 'eDakke', en: 'left' }
];

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
const other = <T>(rng: Rng, list: readonly T[], not: T) => rng.pick(list.filter((x) => x !== not));

type Scene = (rng: Rng) => Conversation['dialogue'];

const scenes: Scene[] = [
	(rng) => {
		const item = rng.pick(ITEMS);
		const q = 1 + rng.int(4);
		const price = 30 + 10 * rng.int(6);
		const lower = price - 10;
		const n = numberWord(q);
		return dialogue(
			'At the market',
			`You need ${q} kg of ${item.en}.`,
			line('Vendor', 'eenu beeku?', 'What do you need?'),
			you(`${n} keji ${item.r} koDi.`, `${q} kg of ${item.en}, please.`, [`${n} keji ${item.r} beeDa.`, `${numberWord(q === 1 ? 2 : q - 1)} keji ${item.r} koDi.`]),
			line('Vendor', `kejige ${numberWord(price)} ruupaayi.`, `${price} rupees a kilo.`),
			you(`tumba jaasti. ${numberWord(lower)} koDtiini.`, `Too much. I’ll give ${lower}.`, [`tumba kammi. ${numberWord(lower)} koDtiini.`, `tumba jaasti. ${numberWord(lower)} koDtaane.`]),
			line('Vendor', 'sari, tagoLLi.', 'OK, take it.')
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
			you(`${area.dat} bartiiraa?`, `Will you come to ${area.en}?`, [`${area.loc} bartiiraa?`, `${area.dat} bandri?`]),
			line('Driver', `${numberWord(fare)} ruupaayi aagatte.`, `It’ll be ${fare} rupees.`),
			you(`${numberWord(offer)} koDtiini.`, `I’ll give ${offer}.`, [`${numberWord(offer)} koDi.`, `${numberWord(offer)} koTTe.`]),
			line('Driver', 'sari, kuutkoLLi.', 'OK, sit.'),
			you(`illi ${dir.r} tirugi.`, `Turn ${dir.en} here.`, [`illi ${other(rng, DIRS, dir).r} tirugi.`, `illi ${dir.r} tirugtiini.`])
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
			line('Friend', 'ninne eenu maaDide?', 'What did you do yesterday?'),
			you(
				`ninne ${place.dat} hoode. alli ${act.obj} ${conjugate(v, 'past', '1s')}.`,
				`Yesterday I went to ${place.en}. I ${act.past} there.`,
				[
					`ninne ${place.dat} hoogtiini. alli ${act.obj} ${conjugate(v, 'nonpast', '1s')}.`,
					`ninne ${place.loc} hoode. alli ${act.obj} ${conjugate(v, 'past', '1s')}.`
				]
			),
			line('Friend', 'oho! chennaagittaa?', 'Oh! Was it good?'),
			good
				? you('houdu, tumba chennaagittu.', 'Yes, it was really good.', ['houdu, tumba chennaagide.', 'houdu, tumba chennaagirutte.'])
				: you('illa, swalpa boor aaytu.', 'No, it was a bit boring.', ['illa, swalpa boor aagatte.', 'alla, swalpa boor aaytu.'])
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
			line('Friend', 'naaLe eenu maaDtiiya?', 'What are you doing tomorrow?'),
			you(
				`naaLe ${place.dat} hoogi ${act.obj} ${conjugate(v, 'nonpast', '1s')}.`,
				`Tomorrow I’ll go to ${place.en} and ${act.en}.`,
				[
					`naaLe ${place.dat} hoogi ${act.obj} ${conjugate(v, 'past', '1s')}.`,
					`naaLe ${place.dat} hoogi ${act.obj} ${conjugate(v, 'nonpast', '3m')}.`
				]
			),
			line('Friend', 'naanuu bartiini!', 'I’ll come too!'),
			you(`sari, ${numberWord(h)} gaNTege sigooNa.`, `OK, let’s meet at ${h} o’clock.`, [`sari, ${numberWord(h)} gaNTege sigtaane.`, `sari, ${numberWord(h)} gaNTeyinda sigooNa.`])
		);
	},
	(rng) => {
		const name = rng.pick(NAMES);
		const city = rng.pick(CITIES);
		return dialogue(
			'Meeting someone new',
			'At a friend’s party.',
			line('Guest', 'namaskaara! nimma hesaru eenu?', 'Hello! What’s your name?'),
			you(`nanna hesaru ${name}.`, `My name is ${cap(name)}.`, [`nimma hesaru ${name}.`, 'nanna hesaru eenu?']),
			line('Guest', 'niivu elliyavru?', 'Where are you from?'),
			you(`naanu ${city.abl} bandiddiini.`, `I’ve come from ${city.en}.`, [`naanu ${city.dat} bandiddiini.`, `naanu ${city.abl} bandidaare.`]),
			line('Guest', 'kannaDa kalitiddiiraa?', 'Are you learning Kannada?'),
			you('houdu, swalpa swalpa kalitiddiini.', 'Yes, I’m learning a little.', ['houdu, swalpa swalpa kalitiddiiri.', 'houdu, swalpa swalpa kalitide.'])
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
