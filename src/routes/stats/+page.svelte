<script lang="ts">
	import { LOOSES_KEY, WINS_KEY } from "$lib/constants/constants";

	const wins = localStorage.getItem(WINS_KEY) || "0";
	const looses = localStorage.getItem(LOOSES_KEY) || "0";
</script>

<div>
	<h4>You managed to find the right word {wins} times!</h4>
	{#if looses != "0"}
		<h4>But you lost {looses} times.</h4>
	{/if}
</div>
