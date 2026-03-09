export interface TreasureCumulo {
    id: number;
    divider_title: string;
    monete: { mr?: number; ma?: number; mo?: number; mp?: number };
    other?: {
        magic?: string[];
        other?: { value: number; type: string; data: string[] };
    };
}
