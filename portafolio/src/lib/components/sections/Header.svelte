<script lang="ts">
	import type { Profile } from '#lib/data/profile.js';
	import { hasCases } from '#lib/data/visibility.js';
	import ModeToggle from '#lib/components/ModeToggle.svelte';

	let { profile }: { profile: Profile } = $props();

	const links = $derived(
		[
			{ href: '#experiencia', label: 'Experiencia' },
			{ href: '#especialidades', label: 'Especialidades' },
			hasCases(profile) ? { href: '#casos', label: 'Casos' } : null,
			{ href: '#contacto', label: 'Contacto' }
		].filter((l) => l !== null)
	);
</script>

<header
	class="bg-background/80 supports-[backdrop-filter]:bg-background/70 fixed inset-x-0 top-0 z-50 border-b backdrop-blur"
>
	<div class="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-6">
		<a
			href="#inicio"
			class="truncate text-sm font-semibold tracking-tight transition-opacity hover:opacity-70"
		>
			{profile.name}
		</a>
		<div class="flex items-center gap-1">
			<nav aria-label="Secciones" class="hidden sm:block">
				<ul class="flex items-center gap-1">
					{#each links as link (link.href)}
						<li>
							<a
								href={link.href}
								class="text-muted-foreground hover:text-foreground hover:bg-muted rounded-md px-3 py-2 text-sm transition-colors"
							>
								{link.label}
							</a>
						</li>
					{/each}
				</ul>
			</nav>
			<ModeToggle />
		</div>
	</div>
</header>
