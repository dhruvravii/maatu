import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ parent, params }) => {
	const { pack } = await parent();
	for (const unit of pack.units) {
		const lesson = unit.lessons.find((l) => l.id === params.lesson);
		if (lesson) return { unit, lesson };
	}
	error(404, 'Lesson not found');
};
