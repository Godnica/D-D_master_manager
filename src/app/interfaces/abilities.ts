import { Characteristics, Skills } from "../constants/characteristics";
import { Achievement } from "./achievement";
import { BonusMalus } from "./bonus-malus";

export interface Ability {
    id: string;
    name: string;
    description: string;
    characteristic: Characteristics;
    skill: Skills;
    cd: number;
    ripetibile: boolean;
    successo?: string;
    fallimento?: string;
    successoCritico?: string;
    fallimentoCritico?: string;
    requiredAchievements?: Achievement[];
    rewardedAchievements?: Achievement[];
    bonusMalus?: BonusMalus[];
    mantieni10?: boolean;

}
