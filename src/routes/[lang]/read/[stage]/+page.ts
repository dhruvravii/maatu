import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ parent, params }) => {
	const { pack } = await parent();
	const index = pack.reading?.stages.findIndex((s) => s.id === params.stage) ?? -1;
	if (index < 0) error(404, 'Reading stage not found');
	return { index, stage: pack.reading!.stages[index] };
};
