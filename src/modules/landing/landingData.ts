import type { landingDataType } from "./landingTypes";
import tictactoe from "#modules/landing/assets/TicTacToe.png"

export const landingData = { games: [
  {
    title: "3 en Raya",
    slug: "tic-tac-toe",
    date: new Date("2026-11-30"),
    desc: "Marca 3 casillas en linea para ganar",
    dificulty: "facil",
    image: tictactoe
  },
  {
    title: "Busca Minas",
    slug: "minesweeper",
    date: new Date("2026-12-2"),
    desc: "Intenta no explotar",
    dificulty: "normal",
    image: ""
  },
  {
    title: "Minecraft",
    slug: "minecraft",
    date: new Date("2026-12-2"),
    desc: "voxeles",
    dificulty: "dificil",
    image: ""
  }
]} satisfies landingDataType