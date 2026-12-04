<script lang="ts">
	import type { Case } from '#lib/data/profile.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import { Badge } from '#lib/components/ui/badge/index.js';

	let { cases }: { cases: Case[] } = $props();
</script>

<section id="casos" class="scroll-mt-16 py-20 sm:py-24">
	<div class="mb-12 max-w-2xl">
		<p class="text-muted-foreground text-sm font-medium">Resultados</p>
		<h2 class="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">Casos</h2>
	</div>

	<div class="grid gap-4 md:grid-cols-2">
		{#each cases as item (item.title)}
			<Card.Root class="h-full">
				<Card.Header>
					<Card.Title class="text-base font-semibold"><h3>{item.title}</h3></Card.Title>
				</Card.Header>
				<Card.Content class="flex-1">
					<dl class="space-y-4">
						{#each [{ label: 'Problema', text: item.problem }, { label: 'Solución', text: item.solution }, { label: 'Resultado', text: item.result }] as row (row.label)}
							<div>
								<dt class="text-muted-foreground text-xs font-medium tracking-wide uppercase">
									{row.label}
								</dt>
								<dd
									class="mt-1 leading-relaxed {row.label === 'Resultado'
										? 'text-foreground font-medium'
										: 'text-foreground/80'}"
								>
									{row.text}
								</dd>
							</div>
						{/each}
					</dl>
				</Card.Content>
				<Card.Footer>
					<ul class="flex flex-wrap gap-1.5" aria-label="Tecnologías">
						{#each item.tech as tech (tech)}
							<li><Badge variant="secondary">{tech}</Badge></li>
						{/each}
					</ul>
				</Card.Footer>
			</Card.Root>
		{/each}
	</div>
</section>
