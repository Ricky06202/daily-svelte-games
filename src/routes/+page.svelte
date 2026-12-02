<script lang="ts">
	import LandingCard from '#modules/landing/components/LandingCard.svelte';
	import { landingData } from '#modules/landing/landingData.ts';
</script>

<h1>Video Juegos Diarios con <strong>Svelte</strong></h1>

<main>
	{#each landingData.games as game (game.slug)}
		<LandingCard {...game} />
	{/each}
</main>

<style>
	main {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 1rem;
	}
	h1 {
		text-align: center;
	}
	strong {
		color: orangered;
	}
</style>
