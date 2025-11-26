export interface Badge {
    name: string;
    description: string;
}

export interface Controller extends Badge {
    value: number;
}