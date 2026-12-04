<script lang="ts">
	import type { Profile } from '#lib/data/profile.js';
	import { hasCv } from '#lib/data/visibility.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Download, MapPin, ArrowRight } from '@lucide/svelte';

	let { profile }: { profile: Profile } = $props();
</script>

<section id="inicio" class="scroll-mt-16 pt-20 pb-20 sm:pt-28 sm:pb-24">
	{#if profile.location}
		<p class="text-muted-foreground mb-6 inline-flex items-center gap-1.5 text-sm">
			<MapPin class="size-4" aria-hidden="true" />
			{profile.location}
		</p>
	{/if}
	<h1 class="text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
		{profile.name}
	</h1>
	<p class="text-muted-foreground mt-3 text-lg font-medium text-balance sm:text-xl">
		{profile.role}
	</p>
	<p class="text-foreground/80 mt-6 max-w-2xl text-base leading-relaxed text-pretty sm:text-lg">
		{profile.summary}
	</p>
	<div class="mt-10 flex flex-wrap gap-3">
		{#if hasCv(profile)}
			<Button href={profile.cvUrl} download="cv.pdf" size="lg" class="px-4">
				<Download data-icon="inline-start" />
				Descargar CV
			</Button>
		{/if}
		<Button href="#contacto" variant="outline" size="lg" class="px-4">
			Contacto
			<ArrowRight data-icon="inline-end" />
		</Button>
	</div>
</section>
