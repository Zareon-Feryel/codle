<script lang="ts">
	import { CHARACTERS, MAX_ATTEMPTS, EMPTY_CHAR, WINS_KEY, LOOSES_KEY } from "$lib/constants/constants";
	import { type TCharacterWithEmpty } from "$lib/types/types";
	import { compareWords, createEmptyTries, createEmptyWord, getStatusColor, isWordComplete, isWordEmpty } from "$lib/helpers/helpers";
	import { WORDS } from "$lib/constants/words";
	import Character from "$lib/components/character/character.svelte";
	import Endgame from "$lib/components/end-game/endgame.svelte";
	import Button from "$lib/components/common/button.svelte";
	import { onMount, onDestroy } from "svelte";

	const word = WORDS[Math.floor(Math.random() * WORDS.length)];
	const characters = Object.keys(CHARACTERS) as TCharacterWithEmpty[];

	let characterStatus = $state({
		correct: new Set<TCharacterWithEmpty>(),
		present: new Set<TCharacterWithEmpty>(),
		absent: new Set<TCharacterWithEmpty>(),
	});

	let currentTry = $state(createEmptyWord());
	let currentAttempt = $state(0);
	let win = $state<boolean | undefined>(undefined);
	let tries = $state(createEmptyTries());
	let isSubmitButtonDisabled = $derived(!isWordComplete(currentTry) || currentAttempt === MAX_ATTEMPTS);
	let isHintDisplayed = $state(false);

	function addCharacterToCurrentWord(char: TCharacterWithEmpty) {
		if (isWordComplete(currentTry)) {
			if (currentTry.includes(char)) {
				currentTry[currentTry.lastIndexOf(char)] = EMPTY_CHAR;
				return;
			}
		}

		const emptyIndex = currentTry.indexOf(EMPTY_CHAR);
		if (emptyIndex !== -1) {
			currentTry[emptyIndex] = char;
		}
	}

	function submit() {
		if (!isWordComplete(currentTry) || currentAttempt === MAX_ATTEMPTS) return;
		tries[currentAttempt] = currentTry;
		currentAttempt += 1;
		const results = compareWords(word.word, currentTry);
		characterStatus = {
			correct: new Set([...characterStatus.correct, ...results.correct]),
			present: new Set([...characterStatus.present, ...results.present]),
			absent: new Set([...characterStatus.absent, ...results.absent]),
		};

		if (currentTry.join("") === word.word) {
			win = true;
			return;
		}
		if (currentAttempt === MAX_ATTEMPTS) {
			win = false;
			return;
		}

		currentTry = createEmptyWord();
	}

	function deleteLastChar() {
		if (isWordEmpty(currentTry)) return;
		const charIndex = currentTry.indexOf(EMPTY_CHAR) - 1;
		if (charIndex < 0) {
			currentTry[currentTry.length - 1] = EMPTY_CHAR;
			return;
		}
		currentTry[charIndex] = EMPTY_CHAR;
	}

	$effect(() => {
		if (win === true) {
			localStorage.setItem(WINS_KEY, String(Number(localStorage.getItem(WINS_KEY) ?? "0") + 1));
		} else if (win === false) {
			localStorage.setItem(LOOSES_KEY, String(Number(localStorage.getItem(LOOSES_KEY) ?? "0") + 1));
		}
	});

	function handleKeyDown(event: KeyboardEvent) {
		const key = event.key.toUpperCase();

		if (characters.includes(key as TCharacterWithEmpty)) {
			addCharacterToCurrentWord(key as TCharacterWithEmpty);
		}

		if (key === "ENTER") {
			if (win !== undefined) {
				window.location.reload();
				return;
			}
			submit();
		}

		if (key === "BACKSPACE" || key === "DELETE") {
			deleteLastChar();
		}
	}

	onMount(() => {
		window.addEventListener("keydown", handleKeyDown);
	});

	onDestroy(() => {
		if (typeof window === "undefined") return;
		window.removeEventListener("keydown", handleKeyDown);
	});
</script>

<div class="bg-accent h-full text-white">
	<div class="pb-2 text-center">
		<p>
			Welcome to Codle ! Guess the <b class="italic">tech</b> word in 6 tries.
		</p>
	</div>
	{#if win !== undefined}
		<Endgame isWin={win} word={word.word} />
	{:else}
		<!-- PREVIOUS TRIES DISPLAY -->
		{#each Array(MAX_ATTEMPTS) as _, i}
			<div class="flex justify-center mb-2">
				{#each Array(word.word.length) as __, j}
					<div
						class={"w-12 h-12 border border-gray-700 flex items-center justify-center m-1 text-2xl " +
							getStatusColor(tries[i]?.[j], word.word[j], characterStatus)}
					>
						{#if tries[i] && tries[i][j]}
							{tries[i][j]}
						{/if}
					</div>
				{/each}
			</div>
		{/each}

		<div class="border-b border-gray-700 my-5"></div>

		<!-- CURRENT TRY DISPLAY -->
		<div class="flex justify-center mb-2">
			{#each Array(word.word.length) as _, i}
				<div class={"w-12 h-12 border border-gray-700 flex items-center justify-center m-1 text-2xl "}>
					{#if currentTry[i] && currentTry[i]}
						{currentTry[i]}
					{/if}
				</div>
			{/each}
		</div>

		<!-- CURRENT TRY INPUT -->
		<div class="mt-4 flex flex-wrap max-w-md justify-center relative">
			{#each characters as char}
				<Character character={char} {addCharacterToCurrentWord} {characterStatus} />
			{/each}
			<button
				onclick={deleteLastChar}
				class="absolute bottom-0 right-1 px-2 h-8 border border-gray-700 flex items-center justify-center m-1 text-2xl hover:cursor-pointer hover:bg-gray-700"
			>
				DELETE
			</button>
		</div>
		<Button {isSubmitButtonDisabled} {submit} fullWidth>SUBMIT</Button>
		<div class="flex flex-col justify-center items-center pb-7 w-full">
			<Button submit={() => (isHintDisplayed = !isHintDisplayed)}>{isHintDisplayed ? "Hide" : "Show"} hint</Button>
			{#if isHintDisplayed}
				<p class="italic max-w-96">{word.hint}</p>
			{/if}
		</div>
	{/if}
</div>
