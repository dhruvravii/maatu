import { isReadable, knownUnits, nativeOf, readingSession, units } from './reading.ts';
import { conversationLibrary } from './conversations.ts';
import { createRng } from './random';
import type { Exercise, GrammarBlock, LanguagePack, Phrase } from './types';
import { englishKey } from './answer';

/** Static checks over a language pack's content. Returns human-readable problems. */
export function validatePack(pack: LanguagePack): string[] {
	const problems: string[] = [];
	const { script } = pack;
	const key = script.strictKey;

	const roman = (where: string, r: string | undefined) => {
		if (!r) return;
		const issue = script.checkRoman?.(r);
		if (issue) problems.push(`${where}: ${issue} in “${r}”`);
	};
	const phrase = (where: string, ph: Phrase) => {
		if (!ph.r?.trim()) problems.push(`${where}: empty phrase`);
		if (!ph.en?.trim()) problems.push(`${where}: missing English for “${ph.r}”`);
		roman(where, ph.r);
		roman(where, ph.formal);
		ph.alt?.forEach((a) => roman(where, a));
	};
	const inline = (where: string, text: string) => {
		for (const m of text.matchAll(/\{\{(.+?)\}\}/g)) roman(where, m[1]);
	};
	const block = (where: string, b: GrammarBlock) => {
		if (b.type === 'p' || b.type === 'tip' || b.type === 'h') inline(where, b.text);
		if (b.type === 'list') b.items.forEach((i) => inline(where, i));
		if (b.type === 'examples') b.items.forEach((i) => phrase(where, i));
		if (b.type === 'table') {
			for (const row of b.rows) if (row.length !== b.head.length) problems.push(`${where}: table row width ${row.length} ≠ ${b.head.length}`);
		}
	};

	const exercise = (where: string, e: Exercise) => {
		switch (e.kind) {
			case 'mcq': {
				phrase(where, e.q);
				if (!e.distractors.length) problems.push(`${where}: mcq without distractors`);
				if (e.dir === 'to-target') {
					e.distractors.forEach((d) => roman(where, d));
					if (e.distractors.some((d) => key(d) === key(e.q.r))) problems.push(`${where}: distractor equals answer “${e.q.r}”`);
				} else if (e.distractors.some((d) => englishKey(d) === englishKey(e.q.en))) {
					problems.push(`${where}: distractor equals answer “${e.q.en}”`);
				}
				break;
			}
			case 'type':
			case 'speak':
				phrase(where, e.q);
				break;
			case 'listen':
				phrase(where, e.q);
				if (e.mode !== 'transcribe' && !e.distractors?.length) problems.push(`${where}: listen without distractors`);
				break;
			case 'build': {
				phrase(where, e.q);
				const tokens = new Set(e.q.r.split(/\s+/).map(key));
				e.extra?.forEach((x) => {
					roman(where, x);
					if (tokens.has(key(x))) problems.push(`${where}: extra tile “${x}” is part of the answer`);
				});
				break;
			}
			case 'match': {
				if (e.pairs.length < 2) problems.push(`${where}: match needs ≥2 pairs`);
				e.pairs.forEach((p) => phrase(where, p));
				const ens = e.pairs.map((p) => englishKey(p.en));
				if (new Set(ens).size !== ens.length) problems.push(`${where}: duplicate English in match`);
				break;
			}
			case 'fill': {
				if (e.text.split('___').length !== 2) problems.push(`${where}: fill text needs exactly one ___`);
				roman(where, e.text.replace('___', ''));
				e.options.forEach((o) => roman(where, o));
				if (!e.options.some((o) => key(o) === key(e.answer))) problems.push(`${where}: answer “${e.answer}” not among options`);
				if (new Set(e.options.map(key)).size !== e.options.length) problems.push(`${where}: duplicate options`);
				break;
			}
			case 'transform':
				phrase(where, e.from);
				phrase(where, e.to);
				e.distractors?.forEach((d) => roman(where, d));
				if (e.distractors?.some((d) => key(d) === key(e.to.r))) problems.push(`${where}: transform distractor equals answer`);
				break;
			case 'letter':
				roman(where, e.roman);
				if (e.distractors.length < 2) problems.push(`${where}: letter needs ≥2 distractors`);
				if (e.distractors.includes(e.dir === 'to-sound' ? e.roman : e.glyph)) problems.push(`${where}: letter distractor equals answer`);
				break;
			case 'read':
				phrase(where, e.q);
				if (e.written && !e.q.formal) problems.push(`${where}: written read without formal form`);
				if (e.mode === 'meaning' && !e.distractors?.length) problems.push(`${where}: read-meaning without distractors`);
				break;
			case 'spell':
				phrase(where, e.q);
				break;
			case 'dialogue':
				e.lines.forEach((l, i) => {
					phrase(`${where} line ${i + 1}`, l.p);
					if (l.you) {
						if (!l.options?.length) problems.push(`${where} line ${i + 1}: learner turn without options`);
						l.options?.forEach((o) => roman(where, o));
						if (l.options?.some((o) => key(o) === key(l.p.r))) problems.push(`${where} line ${i + 1}: option equals the answer`);
					}
				});
				break;
		}
	};

	const unitIds = new Set<string>();
	const lessonIds = new Set<string>();
	const resourceIds = new Set(pack.resources.map((r) => r.id));
	const drillIds = new Set(pack.drills.map((d) => d.id));

	for (const u of pack.units) {
		if (unitIds.has(u.id)) problems.push(`duplicate unit id ${u.id}`);
		unitIds.add(u.id);
		u.notes.forEach((b, i) => block(`${u.id} notes[${i}]`, b));
		u.sources?.forEach((s) => resourceIds.has(s.resource) || problems.push(`${u.id}: unknown resource ${s.resource}`));
		u.drills?.forEach((d) => drillIds.has(d) || problems.push(`${u.id}: unknown drill ${d}`));
		if (u.dialogue) exercise(`${u.id} dialogue`, u.dialogue);
		for (const l of u.lessons) {
			if (lessonIds.has(l.id)) problems.push(`duplicate lesson id ${l.id}`);
			lessonIds.add(l.id);
			l.vocab.forEach((v, i) => phrase(`${l.id} vocab[${i}]`, v));
			l.exercises.forEach((e, i) => exercise(`${l.id} ex[${i}] (${e.kind})`, e));
		}
	}
	pack.phrasebook?.forEach((s) => s.items.forEach((p) => phrase(`phrasebook ${s.title}`, p)));

	if (pack.reading) {
		const glyphs = new Set<string>();
		pack.reading.intro.forEach((b, i) => block(`reading intro[${i}]`, b));
		pack.reading.stages.forEach((stage, i) => {
			const where = `reading ${stage.id}`;
			stage.notes.forEach((b, j) => block(`${where} notes[${j}]`, b));
			for (const l of stage.letters) {
				roman(where, l.roman);
				if (glyphs.has(l.glyph)) problems.push(`${where}: letter ${l.glyph} introduced twice`);
				glyphs.add(l.glyph);
				if (!units(l.unlocks ?? l.glyph).length) problems.push(`${where}: letter ${l.glyph} unlocks nothing`);
			}
			const known = knownUnits(pack.reading!, i);
			for (const w of stage.words) {
				phrase(where, w);
				if (stage.written && !w.formal) problems.push(`${where}: written-stage word “${w.r}” has no formal form`);
				const n = nativeOf(pack, w, stage.written);
				if (!isReadable(n, known)) {
					const missing = [...new Set(units(n).filter((u) => !known.has(u)))].join(' ');
					problems.push(`${where}: “${w.r}” (${n}) uses letters not yet taught: ${missing}`);
				}
			}
			try {
				readingSession(pack, i, createRng(7)).forEach((it, j) => exercise(`${where} session[${j}]`, it.ex));
			} catch (err) {
				problems.push(`${where} session threw: ${(err as Error).message}`);
			}
		});
	}

	const talkIds = new Set<string>();
	for (const c of conversationLibrary(pack)) {
		if (talkIds.has(c.id)) problems.push(`duplicate conversation id ${c.id}`);
		talkIds.add(c.id);
		if (!c.dialogue.lines.some((l) => l.you)) problems.push(`conversation ${c.id}: no learner turns`);
		exercise(`conversation ${c.id}`, c.dialogue);
	}

	// Generated drills must also be well-formed.
	const rng = createRng(42);
	for (const d of pack.drills) {
		try {
			d.generate(rng, 150, {}).forEach((e, i) => exercise(`drill ${d.id}[${i}]`, e));
		} catch (err) {
			problems.push(`drill ${d.id} threw: ${(err as Error).message}`);
		}
	}
	for (const pr of pack.paradigms) {
		for (const lemma of pr.lemmas) {
			try {
				pr.build(lemma.id).sections.forEach((s) => s.rows.forEach((r) => roman(`${pr.id}/${lemma.id}`, r.form.r)));
			} catch (err) {
				problems.push(`paradigm ${pr.id}/${lemma.id} threw: ${(err as Error).message}`);
			}
		}
	}
	return problems;
}
