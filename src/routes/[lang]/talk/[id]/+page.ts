import { error } from '@sveltejs/kit';
import { conversationLibrary } from '#lib/core/conversations.ts';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ parent, params }) => {
	const { pack } = await parent();
	const conversation = conversationLibrary(pack).find((c) => c.id === params.id);
	if (!conversation) error(404, 'Conversation not found');
	return { conversation };
};
