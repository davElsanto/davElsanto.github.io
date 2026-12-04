<script lang="ts">
	import { profile } from '#lib/data/profile.js';
	import { hasCases, hasLearning } from '#lib/data/visibility.js';
	import { Separator } from '#lib/components/ui/separator/index.js';
	import Header from '#lib/components/sections/Header.svelte';
	import Hero from '#lib/components/sections/Hero.svelte';
	import Experience from '#lib/components/sections/Experience.svelte';
	import Skills from '#lib/components/sections/Skills.svelte';
	import Cases from '#lib/components/sections/Cases.svelte';
	import Contact from '#lib/components/sections/Contact.svelte';
	import Footer from '#lib/components/sections/Footer.svelte';

	const description = `${profile.name} — ${profile.role}. ${profile.summary}`;
</script>

<svelte:head>
	<title>{profile.name} · {profile.role}</title>
	<meta name="description" content={description} />
</svelte:head>

<Header {profile} />

<main class="mx-auto max-w-5xl px-6 pt-16">
	<Hero {profile} />
	<Separator />
	<Experience experience={profile.experience} />
	<Separator />
	<Skills skills={profile.skills} learning={hasLearning(profile) ? profile.learning : []} />
	{#if hasCases(profile)}
		<Separator />
		<Cases cases={profile.cases} />
	{/if}
	<Contact contact={profile.contact} />
</main>

<Footer name={profile.name} />
