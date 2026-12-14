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
	/** Per language: show native script prominently and hide romanization until tapped. */
	scriptFirst: Record<string, boolean>;
	/** Conversation practice: other speakers are audio-only until revealed. */
	listenOnly: boolean;
	/** Conversation practice: say your line from the English, without choices. */
	answerFromMemory: boolean;
}

const KEY = 'maatu:settings';
const defaults: Settings = {
	romanStyle: 'simple',
	showScript: true,
	showFormal: false,
	speechRate: 0.85,
	autoplay: true,
	useMic: true,
	sessionLength: 15,
	scriptFirst: {},
	listenOnly: false,
	answerFromMemory: false
};

export const settings: Settings = $state(typeof localStorage === 'undefined' ? defaults : load(KEY, defaults));

export const isScriptFirst = (code: string) => !!settings.scriptFirst[code];

export function persistSettings() {
	save(KEY, $state.snapshot(settings));
}
