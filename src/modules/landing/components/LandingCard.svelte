<script lang="ts">
	import { resolve } from '$app/paths';
	import type { landingCardProps } from '../landingTypes';

	const { image, title, desc, date, dificulty, slug }: landingCardProps = $props();
</script>

<a href={resolve('/games/[game]', { game: slug })}>
	<div class="imagen"><img src={image} alt="imagen de {title}" /></div>
	<div>
		<h2 class="title">{title}</h2>
		<p class="desc">{desc}</p>
		<div class="detail">
			<span>{date.toLocaleDateString('es-PA', { timeZone: 'UTC' })}</span>
			<span>{dificulty}</span>
		</div>
	</div>
</a>

<style>
  * {
    margin: 0;
    font-size: 1rem;
    font-weight: normal;
  }
  a {
    background-color: rgb(255, 159, 111);
    text-decoration: none;
    color: black;
    border-radius: 1rem;
    display: block;
    gap: 0;
    width: fit-content;
    padding: 10px;
  }
  .imagen {
    height: 200px;
    border-radius: 1rem;
  }
  img {
    height: 100%;
    width: 100%;
    border-radius: 10px;
    object-fit: contain;
  }
  .title {
    font-size: 2rem;
    text-align: center;
  }
  .desc {
    text-align: center;
  }
  .detail {
    margin-top: 10px;
    display: flex;
    justify-content: space-between;
  }

  .detail > span {
    background-color: rgb(246, 72, 14);
    color: white;
    padding: 0 5px;
    border-radius: 10px;
  }
</style>