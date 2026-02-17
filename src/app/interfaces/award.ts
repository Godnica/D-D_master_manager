import { Achievement } from "./achievement";
import { BonusMalus } from "./bonus-malus";

export interface Award {
    description: string;
    rewardedBonusMalus?: BonusMalus[];
    rewardedAchievements?: Achievement[];
    /**
     * @deprecated Legacy typo kept for backward compatibility with old persisted data.
     * Prefer `rewardedAchievements`.
     */
    rewardedAchivement?: Achievement[];
}
