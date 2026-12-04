<script lang="ts">
	import { Sun, Moon } from '@lucide/svelte';
	import { toggleMode } from 'mode-watcher';
	import { Button } from '#lib/components/ui/button/index.js';
</script>

<Button onclick={toggleMode} variant="ghost" size="icon" class="relative" aria-label="Cambiar tema">
	<Sun
		class="size-[1.15rem] scale-100 rotate-0 transition-all! dark:scale-0 dark:-rotate-90"
	/>
	<Moon
		class="absolute size-[1.15rem] scale-0 rotate-90 transition-all! dark:scale-100 dark:rotate-0"
	/>
	<span class="sr-only">Cambiar tema</span>
</Button>
