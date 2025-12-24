import bottle1 from '../assets/AlsaceBottle.png'
import bottle2 from '../assets/BordeauxBottle.png'

type BottleType =
  | "bordeaux"
  | "burgundy"
  | "alsace"
  | "champagne"
  | "port"
  | "rhine";


export const bottle:{type: BottleType ,image: string, labelArea?: any}[] =[
    {type: 'alsace' ,image: bottle1,  labelArea: {
    x: 0.15,
    y: 0.50,
    width: 0.70,
  }},
    {type: 'bordeaux' ,image: bottle2, labelArea: {
    x: 0.10,
    y: 0.50,
    width: 0.80,
  }},
]
