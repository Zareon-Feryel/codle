import type { CHARACTERS, EMPTY_CHAR } from "$lib/constants/constants";

export type TWord = {
	word: string;
	hint: string;
};

export type TCharacter = keyof typeof CHARACTERS;
export type TCharacterWithEmpty = TCharacter | typeof EMPTY_CHAR;

export type TCharacterStatus = {
	correct: Set<TCharacterWithEmpty>;
	present: Set<TCharacterWithEmpty>;
	absent: Set<TCharacterWithEmpty>;
};
