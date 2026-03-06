import { Ability_for } from './abilities';

export interface NPC {
    id: string;
    name: string;
    description: string;
    image?: string;
    abilities?: Ability_for[];
    roomId: string;
    locallyCreated?: boolean;
    exported?: boolean;
}
