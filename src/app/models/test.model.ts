import { Skills } from "../constants/characteristics";

export interface Test {
    name: string;
    description: string;
    cd: number;
    success: any;   // TODO reivedere in base alle tipologie di successo
    failure: any;   // TODO reivedere in base alle tipologie di fallimento
    totalSuccess?: string;
    totalFailure?: string;
    retry?: Retry;
    keep10?: boolean;
    skill: Skills;
    treasure?: any;
    conditions?: any[];
    auto?: boolean;
    hidden?: boolean;
}


export interface Retry {
    numberOfRetries: number;
    increment: number;
}


