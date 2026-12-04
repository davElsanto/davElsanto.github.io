<script lang="ts">
	import { page } from '$app/state';
	import { Button } from '#lib/components/ui/button/index.js';
</script>

<svelte:head>
	<title>Error {page.status}</title>
</svelte:head>

<main class="mx-auto flex min-h-svh max-w-xl flex-col items-start justify-center gap-4 px-6">
	<p class="text-muted-foreground text-sm font-medium">Error {page.status}</p>
	<h1 class="text-3xl font-semibold tracking-tight text-balance">
		{page.error?.message ?? 'Ocurrió un error inesperado'}
	</h1>
	<Button href="/" size="lg" class="mt-2 px-4">Volver al inicio</Button>
</main>
