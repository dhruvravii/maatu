import { error } from '@sveltejs/kit';
import { getLanguage } from '#lib/languages/index.ts';
import type { LayoutLoad } from './$types';

export const load: LayoutLoad = ({ params }) => {
	const pack = getLanguage(params.lang);
	if (!pack) error(404, `No course for “${params.lang}”`);
	return { pack };
};
