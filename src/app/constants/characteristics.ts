export enum Characteristics {
    FORZA = "forza",
    DESTREZZA = "destrezza",
    COSTITUZIONE = "costituzione",
    INTELLIGENZA = "intelligenza",
    SAGGEZZA = "saggezza",
    CARISMA = "carisma",
}

export const CharacteristicsColors: Record<Characteristics, string> = {
    [Characteristics.FORZA]: "#f44336",         // Rosso
    [Characteristics.DESTREZZA]: "#4caf50",     // Verde
    [Characteristics.COSTITUZIONE]: "#ffc107",  // Giallo (Ambra per leggibilità)
    [Characteristics.INTELLIGENZA]: "#2196f3",  // Blu
    [Characteristics.SAGGEZZA]: "#9c27b0",      // Viola
    [Characteristics.CARISMA]: "#e91e63",       // Rosa
};


export enum Skills {
    // Forza (FORZA)
    ATLETICA = "Atletica",

    // Destrezza (DESTREZZA)
    ACROBAZIA = "Acrobazia",
    FURTIVITA = "Furtività",
    RAPIDITADIMANO = "Rapidità di mano", // Sleight of Hand

    // Intelligenza (INTELLIGENZA)
    ARCANO = "Arcano", // Arcana
    STORIA = "Storia", // History
    INDAGARE = "Indagare", // Investigation
    NATURA = "Natura", // Nature
    RELIGIONE = "Religione", // Religion

    // Saggezza (SAGGEZZA)
    CURARE = "Curare", // Medicine
    INTUIZIONE = "Intuizione", // Insight
    PERCEZIONE = "Percezione", // Perception
    SOPRAVVIVENZA = "Sopravvivenza", // Survival
    CURARSI = "Curarsi", // Animal Handling

    // Carisma (CARISMA)
    INGANNO = "Inganno", // Deception
    INTIMIDIRE = "Intimidire", // Intimidation
    ESIBIZIONE = "Esibizione", // Performance
    PERSUASIONE = "Persuasione", // Persuasion
}

export const SkillsToCharacteristics: Record<Skills, Characteristics> = {
    // Forza
    [Skills.ATLETICA]: Characteristics.FORZA,

    // Destrezza
    [Skills.ACROBAZIA]: Characteristics.DESTREZZA,
    [Skills.FURTIVITA]: Characteristics.DESTREZZA,
    [Skills.RAPIDITADIMANO]: Characteristics.DESTREZZA,

    // Intelligenza
    [Skills.ARCANO]: Characteristics.INTELLIGENZA,
    [Skills.STORIA]: Characteristics.INTELLIGENZA,
    [Skills.INDAGARE]: Characteristics.INTELLIGENZA,
    [Skills.NATURA]: Characteristics.INTELLIGENZA,
    [Skills.RELIGIONE]: Characteristics.INTELLIGENZA,

    // Saggezza
    [Skills.CURARE]: Characteristics.SAGGEZZA,
    [Skills.INTUIZIONE]: Characteristics.SAGGEZZA,
    [Skills.PERCEZIONE]: Characteristics.SAGGEZZA,
    [Skills.SOPRAVVIVENZA]: Characteristics.SAGGEZZA,
    [Skills.CURARSI]: Characteristics.SAGGEZZA,

    // Carisma
    [Skills.INGANNO]: Characteristics.CARISMA,
    [Skills.INTIMIDIRE]: Characteristics.CARISMA,
    [Skills.ESIBIZIONE]: Characteristics.CARISMA,
    [Skills.PERSUASIONE]: Characteristics.CARISMA,
};