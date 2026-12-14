import type { Conversation, Dialogue, LanguagePack } from './types.ts';

export const talkLessonId = (id: string) => `talk:${id}`;

/** The pack's own conversations plus every dialogue already in the course. */
export function conversationLibrary(pack: LanguagePack): Conversation[] {
	const course = pack.units.flatMap((u, i) => {
		const level = (i < pack.units.length / 3 ? 1 : i < (2 * pack.units.length) / 3 ? 2 : 3) as Conversation['level'];
		const fromUnit: Conversation[] = u.dialogue ? [{ id: `unit-${u.id}`, theme: 'From the course', level, dialogue: u.dialogue }] : [];
		const fromLessons = u.lessons.flatMap((l) =>
			l.exercises
				.filter((e): e is Dialogue => e.kind === 'dialogue')
				.map((d, j): Conversation => ({ id: `lesson-${l.id}-${j}`, theme: 'From the course', level, dialogue: d }))
		);
		return [...fromUnit, ...fromLessons];
	});
	return [...(pack.conversations ?? []), ...course];
}
