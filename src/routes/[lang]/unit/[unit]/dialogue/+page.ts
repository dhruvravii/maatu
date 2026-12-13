import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ parent, params }) => {
	const { pack } = await parent();
	const unit = pack.units.find((u) => u.id === params.unit);
	if (!unit?.dialogue) error(404, 'No dialogue for this unit');
	return { unit, dialogue: unit.dialogue };
};
