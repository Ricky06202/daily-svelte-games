<script lang="ts">
	type casilla = 1 | 2 | 3 | 4 | null | 'o' | 'x' | 's';
	const tablero = $state(Array<casilla>(25));
</script>

<main>
	<div id="tablero">
		{#each tablero as casilla, i (i)}
			<button>{casilla}</button>
		{/each}
	</div>

</main>

<style>
  main {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100vh;
  }
	#tablero {
		display: grid;
		grid-template-columns: repeat(5, 1fr);
		grid-template-rows: repeat(5, 1fr);
		width: 400px;
		height: 400px;
    gap: 5px;
	}
  #tablero > button {
    border: none;
    background-color: rgb(255, 204, 146);
  }
</style>
