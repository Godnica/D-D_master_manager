import { Ability } from './abilities';

export interface NPC {
    id: string;
    name: string;
    description: string;
    image?: string;
    abilities?: Ability[];
    ownerId?: string;
    adventureId?: string;
}
