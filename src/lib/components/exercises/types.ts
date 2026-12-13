import type { Verdict } from '#lib/core/answer.ts';
import type { Exercise, Phrase } from '#lib/core/types.ts';

export interface ExResult {
	verdict: Verdict;
	/** The model answer to show in feedback. */
	answer?: Phrase;
	/** English answer (for to-en exercises). */
	answerText?: string;
	given?: string;
	note?: string;
}

export type ExProps<K extends Exercise['kind']> = {
	ex: Extract<Exercise, { kind: K }>;
	onresult: (r: ExResult) => void;
};
