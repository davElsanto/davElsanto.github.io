<script lang="ts">
	import type { Profile } from '#lib/data/profile.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import { ArrowUpRight, BriefcaseBusiness, CodeXml, Mail } from '@lucide/svelte';

	let { contact }: { contact: Profile['contact'] } = $props();

	const links = $derived(
		[
			{ href: `mailto:${contact.email}`, label: 'Correo', value: contact.email, icon: Mail, external: false },
			contact.linkedin
				? { href: contact.linkedin, label: 'LinkedIn', value: displayUrl(contact.linkedin), icon: BriefcaseBusiness, external: true }
				: null,
			contact.github
				? { href: contact.github, label: 'GitHub', value: displayUrl(contact.github), icon: CodeXml, external: true }
				: null
		].filter((l) => l !== null)
	);

	function displayUrl(url: string): string {
		return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
	}
</script>

<section id="contacto" class="scroll-mt-16 py-20 sm:py-24">
	<Card.Root class="gap-8 sm:[--card-spacing:--spacing(10)]">
		<Card.Header>
			<p class="text-muted-foreground text-sm font-medium">Contacto</p>
			<h2 class="mt-1 text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
				Conversemos sobre su próximo proyecto
			</h2>
			<p class="text-muted-foreground mt-2 max-w-xl leading-relaxed">
				Disponible para oportunidades laborales y proyectos de integración, soporte y desarrollo.
			</p>
		</Card.Header>
		<Card.Content>
			<ul class="divide-y rounded-lg border">
				{#each links as link (link.label)}
					{@const Icon = link.icon}
					<li>
						<a
							href={link.href}
							target={link.external ? '_blank' : undefined}
							rel={link.external ? 'noopener noreferrer' : undefined}
							class="group hover:bg-muted/60 flex items-center gap-4 px-4 py-4 transition-colors"
						>
							<Icon class="text-muted-foreground size-5 shrink-0" aria-hidden="true" />
							<span class="min-w-0 flex-1">
								<span class="text-muted-foreground block text-xs">{link.label}</span>
								<span class="block truncate font-medium">{link.value}</span>
								{#if link.external}<span class="sr-only">(abre en una pestaña nueva)</span>{/if}
							</span>
							<ArrowUpRight
								class="text-muted-foreground size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
								aria-hidden="true"
							/>
						</a>
					</li>
				{/each}
			</ul>
		</Card.Content>
	</Card.Root>
</section>
