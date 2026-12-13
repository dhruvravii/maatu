import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ parent }) => {
	const { pack } = await parent();
	if (!pack.reading) error(404, `${pack.name} has no reading course yet`);
	return { reading: pack.reading };
};
