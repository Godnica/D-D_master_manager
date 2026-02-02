// badges.ts
// variabile di ambiente che funziona per regolare gli elementi del gioco
// i badge possono influire sull'accesso a determinate funzionalità
// i badge possono essere guadagnati in vari modi
// possono essere temporanei o permanenti
// possono influire sulle (CD) classe difficoltà di alcune azioni
// possono influire sui bonus o malus di alcune azioni


export interface Badges {
    name: string,
    description: string,
    value?: number,
    icon?: string,
    color?: string,
    duration?: Date,
}