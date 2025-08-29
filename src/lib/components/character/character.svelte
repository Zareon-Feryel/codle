<script lang="ts">
	import { getStatusColor } from "$lib/helpers/helpers";
	import type { TCharacterStatus, TCharacterWithEmpty } from "$lib/types/types";

	interface Props {
		character: TCharacterWithEmpty;
		addCharacterToCurrentWord?: (char: TCharacterWithEmpty) => void;
		characterStatus?: TCharacterStatus;
	}
	let { character, addCharacterToCurrentWord, characterStatus }: Props = $props();
</script>

<button
	onclick={() => addCharacterToCurrentWord?.(character)}
	class={"w-8 h-8 border border-gray-700 flex items-center justify-center m-1 text-2xl hover:cursor-pointer hover:bg-gray-700 "}
>
	{character}
</button>
