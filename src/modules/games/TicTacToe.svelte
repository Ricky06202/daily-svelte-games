<script lang="ts">
	type Casilla = 'X' | 'O' | null;
	let turnos = $state(0);
	let hasGanado = $state<boolean | null>(null);
	const tablero = $state(Array<Casilla>(9).fill(null));
	const jugar = (i: number) => {
		if (hasGanado != null) return;
		turnos += 1;
		if (tablero[i] !== null) return;
		tablero[i] = 'X';
		hanGanado();
    if (hasGanado) return
		if (turnos > 4) return;
		let oponente = Math.floor(Math.random() * 9);
		while (tablero[oponente] !== null) oponente = Math.floor(Math.random() * 9);
		tablero[oponente] = 'O';
		hanGanado();
	};

	const hanGanado = () => {
		for (let i = 0; i < 3; i++) {
			if (
				tablero[i * 3] === tablero[i * 3 + 1] &&
				tablero[i * 3] === tablero[i * 3 + 2] &&
				tablero[i * 3] !== null
			) {
				hasGanado = tablero[i * 3] === 'X';
				return;
			}
			if (
				tablero[i] === tablero[i + 3] &&
				tablero[i + 3] === tablero[i + 6] &&
				tablero[i] !== null
			) {
				hasGanado = tablero[i] === 'X';
				return;
			}
		}
		if (tablero[0] === tablero[4] && tablero[4] === tablero[8] && tablero[0] !== null) {
			hasGanado = tablero[0] === 'X';
			return;
		}
		if (tablero[2] === tablero[4] && tablero[4] === tablero[6] && tablero[2] !== null) {
			hasGanado = tablero[2] === 'X';
			return;
		}
	};
</script>

<main>
	<div class="juego">
		{#each tablero as casilla, i (i)}
			<button onclick={() => jugar(i)}>{casilla}</button>
		{/each}
	</div>
	<h2>{hasGanado == null ? 'Buena Suerte!!!' : hasGanado ? 'Ganaste!!!' : 'Perdiste!!!'}</h2>
</main>

<style>
	.juego {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(3, 1fr);
		width: 350px;
		height: 350px;
		gap: 10px;
	}
	.juego > button {
		font-size: 5rem;
		border-radius: 10px;
		border: none;
		background-color: rgb(250, 194, 135);
	}
	main {
		display: flex;
		align-items: center;
		justify-content: center;
		flex-direction: column;
		height: 100vh;
	}
</style>
