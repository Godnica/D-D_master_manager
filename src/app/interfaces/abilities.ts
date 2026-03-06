import { Characteristics, Skills } from "../constants/characteristics";
import { Achievement } from "./achievement";
import { Award } from "./award";
import { BonusMalus } from "./bonus-malus";

export interface Ability {
    id: string;
    name: string;
    description: string;
    characteristic: Characteristics;
    skill: Skills;
    cd: number;
    ripetibile: boolean;
    successo?: Award;
    fallimento?: Award
    successoCritico?: Award;
    fallimentoCritico?: Award;
    requiredAchievements?: Achievement[];
    assignedBonusMalus?: BonusMalus[];
    mantieni10?: boolean;
}

export type AbilityOutcome = 'successo' | 'successoCritico' | 'fallimento' | 'fallimentoCritico';

export interface Ability_for extends Ability {
    tested: boolean;
    result?: AbilityOutcome;
    locallyCreated?: boolean;
    exported?: boolean;
}
