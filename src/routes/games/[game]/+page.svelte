<script lang="ts">
	import type { Component } from "svelte";
	import type { PageProps } from "./$types";
	import TicTacToe from "#modules/games/TicTacToe.svelte";
	import Minesweeper from "#modules/games/Minesweeper.svelte";
  

  const { params }: PageProps = $props()

  const games = new Map<string, Component>([
    ["tic-tac-toe", TicTacToe],
    ["minesweeper", Minesweeper]
  ])
  const Game = $derived(games.get(params.game))
</script>

{#if Game}
  <Game/>
{:else}
  <p>No tenemos ese juego</p>
{/if}