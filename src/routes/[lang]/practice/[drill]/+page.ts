import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ parent, params }) => {
	const { pack } = await parent();
	const drill = pack.drills.find((d) => d.id === params.drill);
	if (!drill) error(404, 'Drill not found');
	return { drill };
};
