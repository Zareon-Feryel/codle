<script lang="ts">
	import Button from "../common/button.svelte";

	interface Props {
		isWin: boolean;
		word: string;
	}
	let { isWin, word }: Props = $props();
</script>

<div class="p-8 rounded-lg text-center">
	{#if isWin}
		<h2 class="text-2xl font-bold mb-4">Congratulations! You Win! 🎉</h2>
		<p>The word to find was: <b>{word}</b></p>
	{:else}
		<h2 class="text-2xl font-bold mb-4">Game Over! The word was: {word}</h2>
	{/if}
	<Button submit={() => location.reload()} isSubmitButtonDisabled={false} fullWidth>Play Again</Button>
</div>
