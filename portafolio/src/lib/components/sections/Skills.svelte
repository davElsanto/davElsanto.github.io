<script lang="ts">
	import type { Learning, Skill } from '#lib/data/profile.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import {
		CodeXml,
		Database,
		Globe,
		GraduationCap,
		History,
		Plug,
		Server,
		Smartphone
	} from '@lucide/svelte';

	let { skills, learning = [] }: { skills: Skill[]; learning?: Learning[] } = $props();

	const icons: Record<string, typeof CodeXml> = {
		plug: Plug,
		server: Server,
		database: Database,
		globe: Globe,
		history: History,
		smartphone: Smartphone
	};
</script>

<section id="especialidades" class="scroll-mt-16 py-20 sm:py-24">
	<div class="mb-12 max-w-2xl">
		<p class="text-muted-foreground text-sm font-medium">Qué hago</p>
		<h2 class="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">Especialidades</h2>
	</div>

	<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
		{#each skills as skill (skill.name)}
			{@const Icon = icons[skill.icon] ?? CodeXml}
			<Card.Root class="h-full">
				<Card.Header class="gap-3">
					<div
						class="bg-muted text-foreground flex size-10 items-center justify-center rounded-lg"
						aria-hidden="true"
					>
						<Icon class="size-5" />
					</div>
					<Card.Title class="text-base font-semibold"><h3>{skill.name}</h3></Card.Title>
				</Card.Header>
				<Card.Content class="flex flex-1 flex-col gap-4">
					<p class="text-muted-foreground leading-relaxed">{skill.description}</p>
					<ul class="mt-auto flex flex-wrap gap-1.5" aria-label="Tecnologías">
						{#each skill.tags as tag (tag)}
							<li><Badge variant="outline">{tag}</Badge></li>
						{/each}
					</ul>
				</Card.Content>
			</Card.Root>
		{/each}
	</div>

	{#if learning.length > 0}
		<div class="mt-12 rounded-xl border border-dashed p-6">
			<h3 class="text-muted-foreground flex items-center gap-2 text-sm font-medium">
				<GraduationCap class="size-4" aria-hidden="true" />
				Actualmente estudiando
			</h3>
			<ul class="mt-4 divide-y">
				{#each learning as item (item.name)}
					<li class="flex flex-col gap-2 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
						<div>
							<p class="text-sm font-medium">{item.name}</p>
							{#if item.note}
								<p class="text-muted-foreground mt-1 max-w-2xl text-sm leading-relaxed">
									{item.note}
								</p>
							{/if}
						</div>
						<Badge variant="secondary" class="shrink-0">En aprendizaje</Badge>
					</li>
				{/each}
			</ul>
		</div>
	{/if}
</section>
