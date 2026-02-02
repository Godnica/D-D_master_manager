// pgs.ts


import { Badges } from "./badges";

export interface Pgs {
    name: string,
    player: string,
    level: number,
    badges?: Badges[],
}