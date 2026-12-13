<script lang="ts">
	import type { Component } from "svelte";
	import type { PageProps } from "./$types";
	import TicTacToe from "#modules/games/TicTacToe.svelte";
	import Minesweeper from "#modules/games/Minesweeper.svelte";
	import Minecraft from "#modules/games/Minecraft.svelte";

  import { landingData } from "#modules/landing/landingData.ts";
  

  const { params }: PageProps = $props()

  const games = new Map<string, Component>([
    [landingData.games[0].slug, TicTacToe],
    [landingData.games[1].slug, Minesweeper],
    [landingData.games[2].slug, Minecraft]
  ])
  const Game = $derived(games.get(params.game))
</script>

{#if Game}
  <Game/>
{:else}
  <p>No tenemos ese juego</p>
{/if}