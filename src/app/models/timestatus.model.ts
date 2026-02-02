export interface TimeStatus {
    time: string;
    date: string;
    temperature: number;
    weather: string;
    season: Season;
}

export enum Season {
    SPRING = 'SPRING',
    SUMMER = 'SUMMER',
    AUTUMN = 'AUTUMN',
    WINTER = 'WINTER'
}
