import { Ability_for } from "./abilities";
import { Item } from "./item";
import { NPC } from "./npc";
import { Pgs } from "./pgs";

export interface Room {
    id: string;
    name: string;
    description: string;
    abilities?: Ability_for[];
    image?: string;
    npgs?: NPC[];
    items: Item[];
    connections: string[]; // Are the connections to other rooms
    pgs?: Pgs[];
    dungeonId: string;
}

export interface Dungeon {
    id: string;
    name: string;
    description: string;
}
