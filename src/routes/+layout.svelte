<script lang="ts">
	import "../app.css";
	import favicon from "$lib/assets/Logo-removebg-preview.png";

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Codle - Guess the word</title>
</svelte:head>

<div class="bg-accent h-screen text-white">
	<nav class="p-4 border-b border-gray-700 flex flex-col justify-center items-center">
		<h1 class="text-3xl font-bold mb-2">Codle</h1>
		<div>
			<a href="/" class="mr-4 hover:underline">Home</a>
			<a href="/stats" class="hover:underline">Statistics</a>
		</div>
	</nav>
	<main class="p-4 flex justify-center">{@render children?.()}</main>
</div>
