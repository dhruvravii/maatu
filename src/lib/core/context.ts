import { getContext, setContext } from 'svelte';
import type { LanguagePack } from './types';

const KEY = Symbol('language-pack');

export const setPack = (pack: LanguagePack) => setContext(KEY, pack);
export const getPack = () => getContext<LanguagePack>(KEY);
