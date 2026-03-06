import { Ability_for } from './abilities';

export interface AdventureItem {
  id: string;
  name: string;
  description: string;
  abilities?: Ability_for[];
  trap?: boolean;
  locallyCreated?: boolean;
  exported?: boolean;
}

export type Item = AdventureItem;
