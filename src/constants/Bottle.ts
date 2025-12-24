import bottle1 from '../assets/AlsaceBottle.png'
import bottle2 from '../assets/BordeauxBottle.png'

type BottleType =
  | "bordeaux"
  | "burgundy"
  | "alsace"
  | "champagne"
  | "port"
  | "rhine";


export const bottle:{type: BottleType ,image: string}[] =[
    {type: 'alsace' ,image: bottle1},
    {type: 'bordeaux' ,image: bottle2},
]
