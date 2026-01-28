export interface BaseItem {
  _pageName?: string;
  name: string;
  class_id: string;
  rarity_id: string;
  inventory_icon?: string;
  required_level?: number;
  required_strength?: number;
  required_dexterity?: number;
  required_intelligence?: number;
  drop_enabled?: string;
  drop_level?: number;
  base_item?: string;
  tags?: string;
  implicit_stat_text?: string;
}

export interface WeaponItem extends BaseItem {
  physical_damage_min?: number;
  physical_damage_max?: number;
  critical_strike_chance?: number;
  attack_speed?: number;
  weapon_range?: number;
  fire_damage_min?: number;
  fire_damage_max?: number;
  cold_damage_min?: number;
  cold_damage_max?: number;
  lightning_damage_min?: number;
  lightning_damage_max?: number;
  chaos_damage_min?: number;
  chaos_damage_max?: number;
}

export interface ArmourItem extends BaseItem {
  armour_min?: number;
  armour_max?: number;
  evasion_min?: number;
  evasion_max?: number;
  energy_shield_min?: number;
  energy_shield_max?: number;
  ward_min?: number;
  ward_max?: number;
}

export interface GemItem extends BaseItem {
  gem_tags?: string;
  skill_id?: string;
  primary_attribute?: string;
  is_support?: boolean;
  mana_cost?: number;
  soul_core_name?: string;
}

export interface ItemStats {
  id: string;
  stat_text: string;
  min_value?: number;
  max_value?: number;
  is_implicit?: boolean;
}

export interface ItemMod {
  id: string;
  mod_id: string;
  min_value?: number;
  max_value?: number;
  is_implicit?: boolean;
}

export type Item = WeaponItem | ArmourItem | GemItem | BaseItem;

export interface ItemFilters {
  class_id?: string;
  rarity_id?: string;
  min_level?: number;
  max_level?: number;
  search?: string;
}

export type ItemRarity =  'magic' | 'rare' | 'unique' | 'gem' | 'currency';

export const RARITY_COLORS: Record<ItemRarity, string> = {
  magic: 'text-blue-400',
  rare: 'text-yellow-400',
  unique: 'text-orange-400',
  gem: 'text-cyan-400',
  currency: 'text-amber-300',
};

export function getRarityColor(rarity: string | undefined): string {
  if (!rarity) return '';
  const normalized = rarity.toLowerCase().replace(/\s+/g, '') as ItemRarity;
  return RARITY_COLORS[normalized];
}
