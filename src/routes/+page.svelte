<script lang="ts">
	import LandingCard from "#modules/landing/components/LandingCard.svelte";
	import { landingData } from "#modules/landing/landingData.ts"
</script>

<h1>Video Juegos Diarios con Svelte</h1>

{#each landingData.games as game (game.slug)}
	<LandingCard {...game}/>
{/each}