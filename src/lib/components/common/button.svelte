<script lang="ts">
	import type { Snippet } from "svelte";

	interface Props {
		isSubmitButtonDisabled?: boolean;
		submit: () => void;
		text?: string;
		fullWidth?: boolean;
		children?: Snippet;
	}
	let { isSubmitButtonDisabled, submit, fullWidth, children }: Props = $props();
</script>

<button
	onclick={submit}
	disabled={isSubmitButtonDisabled}
	class={"flex bg-white text-accent font-semibold rounded p-2 items-center justify-center mt-5 hover:cursor-pointer hover:bg-white/80 disabled:bg-white/10 disabled:cursor-default" +
		(fullWidth ? " w-full" : "")}
>
	{@render children?.()}
</button>
