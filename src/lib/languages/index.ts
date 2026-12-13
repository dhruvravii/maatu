/**
 * Language registry. To add a language:
 *   1. Create src/lib/languages/<code>/index.ts exporting a `LanguagePack` (see core/types.ts).
 *   2. Add it to `packs` below.
 * Nothing else in the app is language-specific.
 */
import type { LanguagePack } from '#lib/core/types.ts';
import { kannada } from './kn';

const packs: LanguagePack[] = [kannada];

export const languages = packs;

export function getLanguage(code: string): LanguagePack | undefined {
	return packs.find((p) => p.code === code);
}
