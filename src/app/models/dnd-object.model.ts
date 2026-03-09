/**
 * Enum defining the possible types of D&D objects.
 * This allows us to categorize entities like Rooms, NPCs, Items, etc.
 */
export enum DndObjectType {
    ADVENTURE = 'ADVENTURE',
    LOCATION = 'LOCATION', // e.g., Tavern, Castle, Room
    NPC = 'NPC',           // Non-Player Character
    ITEM = 'ITEM',
    MONSTER = 'MONSTER',
    EVENT = 'EVENT'
}

export enum Difficulty {
    EASY = 'EASY',
    MEDIUM = 'MEDIUM',
    HARD = 'HARD'
}

/**
 * Base interface for any D&D object created by the DM.
 * Supports nesting via the 'children' property (list of IDs).
 */
export interface DndObject {
    id: string;
    ownerId: string;       // The User UID who created this object
    parentId?: string;     // ID of the parent object (if nested)
    type: DndObjectType;
    name: string;
    description?: string;

    // Dynamic properties for specific types (e.g., HP for NPCs, Price for Items)
    properties: Record<string, any>;

    // References to child objects (e.g., NPCs inside a Tavern)
    childrenIds?: string[];

    createdAt: string;
    updatedAt: string;
}


import { Achievement } from '../interfaces/achievement';
import { BonusMalus } from '../interfaces/bonus-malus';
import { NPC } from '../interfaces/npc';
import { AdventureItem } from '../interfaces/item';
import { Notes } from '../interfaces/notes';
import { Pgs } from '../interfaces/pgs';
import { Ability } from '../interfaces/abilities';
import { Dungeon, Room } from '../interfaces/rooms';
import { TreasureCumulo } from '../interfaces/teasures';
import { Encounter } from '../interfaces/encounters';

export interface Adventure extends DndObject {
    type: DndObjectType.ADVENTURE;
    title: string;
    description: string;
    numberOfPlayers: number;
    pg: PG[]; // Keep for compatibility or remove later if fully replaced
    difficulty: Difficulty;
    achievements?: Achievement[];
    bonusMalus?: BonusMalus[];
    npcs?: NPC[];
    items?: AdventureItem[];
    rooms?: Room[];
    dungeons?: Dungeon[];
    notes?: Notes[];
    pgs?: Pgs[];
    abilities?: Ability[];
    treasures?: TreasureCumulo[];
    encounters?: Encounter[];
}

export interface PG {
    name: string;
    level: number;
    experience: number;
    class: string;
}
