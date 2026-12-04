<script lang="ts">
	let { name }: { name: string } = $props();
	const year = new Date().getFullYear();
</script>

<footer class="border-t">
	<div
		class="text-muted-foreground mx-auto flex max-w-5xl flex-col gap-2 px-6 py-8 text-sm sm:flex-row sm:items-center sm:justify-between"
	>
		<p>© {year} {name}</p>
		<a href="#inicio" class="hover:text-foreground transition-colors">Volver arriba</a>
	</div>
</footer>
