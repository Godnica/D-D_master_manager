// pgs.ts


import { Achievement } from "./achievement";

export interface Pgs {
    name: string,
    player: string,
    level: number,
    achievements?: Achievement[],
    roomId: string,
    experience: number,
}