<script lang="ts">
	import type { Experience } from '#lib/data/profile.js';

	let { experience }: { experience: Experience[] } = $props();
</script>

<section id="experiencia" class="scroll-mt-16 py-20 sm:py-24">
	<div class="mb-12 max-w-2xl">
		<p class="text-muted-foreground text-sm font-medium">Trayectoria</p>
		<h2 class="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">Experiencia</h2>
	</div>

	<ol class="relative space-y-12 border-l pl-8 sm:pl-10">
		{#each experience as item (item.title + item.company + item.period)}
			<li class="relative">
				<span
					class="bg-background ring-foreground/25 absolute top-1.5 -left-[calc(2rem+3.5px)] size-2 rounded-full ring-2 sm:-left-[calc(2.5rem+3.5px)]"
					aria-hidden="true"
				></span>
				<p class="text-muted-foreground text-sm tabular-nums">{item.period}</p>
				<h3 class="mt-1 text-lg font-semibold tracking-tight">{item.title}</h3>
				<p class="text-muted-foreground text-sm">{item.company}</p>
				{#if item.highlights.length > 0}
				<ul class="text-foreground/80 mt-4 space-y-2 text-sm leading-relaxed sm:text-base">
					{#each item.highlights as highlight (highlight)}
						<li class="flex gap-3">
							<span class="bg-muted-foreground/50 mt-2.5 size-1 shrink-0 rounded-full" aria-hidden="true"></span>
							<span>{highlight}</span>
						</li>
					{/each}
				</ul>
				{/if}
			</li>
		{/each}
	</ol>
</section>
