export interface landingCardProps {
	image: string
	title: string
	slug: string
	desc:string
	date: Date
	dificulty: "facil" | "normal" | "dificil"
}

export interface landingDataType {
	games: landingCardProps[]
}

