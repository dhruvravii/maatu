import { load, save } from './storage';

export interface Settings {
	romanStyle: string;
	showScript: boolean;
	showFormal: boolean;
	speechRate: number;
	autoplay: boolean;
	/** Use speech recognition for speaking exercises when available. */
	useMic: boolean;
	sessionLength: number;
}

const KEY = 'maatu:settings';
const defaults: Settings = {
	romanStyle: 'simple',
	showScript: true,
	showFormal: false,
	speechRate: 0.85,
	autoplay: true,
	useMic: true,
	sessionLength: 15
};

export const settings: Settings = $state(typeof localStorage === 'undefined' ? defaults : load(KEY, defaults));

export function persistSettings() {
	save(KEY, $state.snapshot(settings));
}
