import { Injectable } from '@angular/core';
import { tabs, otherLoot, magicTable } from '../constants/teasures_tab';
import { TreasureCumulo } from '../interfaces/teasures';

@Injectable({ providedIn: 'root' })
export class TreasureService {

    generateTreasures(): TreasureCumulo[] {
        const items: TreasureCumulo[] = [];
        let id = 0;

        for (let i = 0; i < 7; i++) items.push(this.genCumulo('tab0_4', '0-4', ++id));
        for (let i = 0; i < 18; i++) items.push(this.genCumulo('tab5_10', '5-10', ++id));
        for (let i = 0; i < 12; i++) items.push(this.genCumulo('tab11_16', '11-16', ++id));
        for (let i = 0; i < 8; i++) items.push(this.genCumulo('tab17', '17+', ++id));

        return items;
    }

    private genCumulo(tab: string, divider_title: string, id: number): TreasureCumulo {
        const monete = this.genMo((tabs as any)[tab].monete);
        const rawOther = this.genOther((tabs as any)[tab].other);
        const other = rawOther ? this.prettifier(rawOther) : undefined;
        return { id, divider_title, monete, other };
    }

    private genMo(monete: any): TreasureCumulo['monete'] {
        const money: any = {};
        Object.keys(monete).forEach(m => {
            money[m] = this.rollDice(monete[m].lanci, monete[m].dado) * monete[m].quantity;
        });
        return money;
    }

    private rollDice(lanci: number, dado: number): number {
        let num = 0;
        for (let i = 0; i < lanci; i++) {
            num += Math.floor(Math.random() * dado) + 1;
        }
        return num;
    }

    private genOther(other: any): { gemme_arte: { quantity: number; type: string }; magic?: Array<{ quantity: number; table: string }> } | null {
        const result = Math.floor(Math.random() * 100) + 1;
        const finder = Object.keys(other).reverse().find(el => Number(el) <= result);
        const ob = other[finder!];
        if (!ob) return null;

        const gemme_arte = {
            quantity: this.rollDice(ob.lanci, ob.dado),
            type: ob.treasure
        };

        if (ob.magic) {
            return { gemme_arte, magic: this.genMagic(ob.magic) };
        }
        return { gemme_arte };
    }

    private genMagic(magic: Array<any>): Array<{ quantity: number; table: string }> {
        return magic.map(el => ({
            quantity: this.rollDice(el.lanci, el.dado),
            table: el.table
        }));
    }

    private prettifier(raw: { gemme_arte: { quantity: number; type: string }; magic?: Array<{ quantity: number; table: string }> }): TreasureCumulo['other'] {
        const lootEntry = (otherLoot as any)[raw.gemme_arte.type];
        const other = {
            value: lootEntry.value,
            type: lootEntry.type,
            data: [] as string[]
        };

        for (let i = 0; i < raw.gemme_arte.quantity; i++) {
            const idx = Math.floor(Math.random() * lootEntry.data.length);
            other.data.push(lootEntry.data[idx]);
        }

        if (!raw.magic) return { other };

        const magicItems: string[] = [];
        raw.magic.forEach(block => {
            const tableEntries = (magicTable as any)[block.table];
            for (let i = 0; i < block.quantity; i++) {
                const roll = Math.floor(Math.random() * 100) + 1;
                const finder = Object.keys(tableEntries).reverse().find(el => Number(el) <= roll);
                if (finder) magicItems.push(tableEntries[finder]);
            }
        });

        return magicItems.length ? { magic: magicItems, other } : { other };
    }
}
