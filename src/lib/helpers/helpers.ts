import { MAX_ATTEMPTS, WORD_LENGTH, EMPTY_CHAR } from "$lib/constants/constants";
import type { TCharacterStatus, TCharacterWithEmpty } from "$lib/types/types";

export const createEmptyWord = (): TCharacterWithEmpty[] =>
	Array(WORD_LENGTH)
		.fill(EMPTY_CHAR)
		.map(() => EMPTY_CHAR);
export const createEmptyTries = (): TCharacterWithEmpty[][] =>
	Array(MAX_ATTEMPTS)
		.fill(EMPTY_CHAR)
		.map(() => createEmptyWord());

export const isWordComplete = (word: TCharacterWithEmpty[]): boolean => !word.includes(EMPTY_CHAR);
export const isWordEmpty = (word: TCharacterWithEmpty[]): boolean => word.every((char) => char === EMPTY_CHAR);

export const compareWords = (
	word: string,
	attempt: TCharacterWithEmpty[]
): {
	correct: TCharacterWithEmpty[];
	present: TCharacterWithEmpty[];
	absent: TCharacterWithEmpty[];
} => {
	let correct: TCharacterWithEmpty[] = [];
	let present: TCharacterWithEmpty[] = [];
	let absent: TCharacterWithEmpty[] = [];

	attempt.forEach((char, index) => {
		if (char === word[index]) {
			correct.push(char);
		} else if (word.includes(char)) {
			present.push(char);
		} else {
			absent.push(char);
		}
	});

	return { correct, present, absent };
};

export const getStatusColor = (char: TCharacterWithEmpty, rightChar: string, status?: TCharacterStatus): string => {
	if (!status) return "";
	if (status.correct.has(char) && char === rightChar) return "bg-green-600 border-green-600 text-white";
	if (status.present.has(char)) return "bg-yellow-600 border-yellow-600 text-white";
	if (status.absent.has(char)) return "bg-gray-800 border-gray-800 text-white";
	return "";
};
