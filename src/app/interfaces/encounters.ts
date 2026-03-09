export interface Monster {
    id: string;
    name: string;
    description: string;
    gs: number;
    xp: number;
}

export interface Encounter {
    id: string;
    name: string;
    description: string;
    monsters?: Monster[];
    treasure?: {
        monete: { mr?: number; ma?: number; mo?: number; mp?: number };
        other?: {
            magic?: string[];
            other?: { value: number; type: string; data: string[] };
        }
    };
    closed: boolean;
}
