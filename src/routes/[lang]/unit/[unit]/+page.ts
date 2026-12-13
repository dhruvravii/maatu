import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ parent, params }) => {
	const { pack } = await parent();
	const unit = pack.units.find((u) => u.id === params.unit);
	if (!unit) error(404, 'Unit not found');
	return { unit, index: pack.units.indexOf(unit) };
};
