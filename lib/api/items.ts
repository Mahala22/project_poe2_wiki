import { cargoQuery, cargoQueryAll } from './cargo';
import type { BaseItem, WeaponItem, ArmourItem, Item, ItemFilters, ItemStats, ItemMod } from '@/lib/types/items';

const ITEM_FIELDS = [
  'name',
  'class_id',
  'rarity_id',
  'inventory_icon',
  'required_level',
  'required_strength',
  'required_dexterity',
  'required_intelligence',
  'drop_enabled',
  'drop_level',
  'base_item',
  'tags',
  'implicit_stat_text',
].join(',');

const WEAPON_FIELDS = [
  'physical_damage_min',
  'physical_damage_max',
  'critical_strike_chance',
  'attack_speed',
  'weapon_range',
  'fire_damage_min',
  'fire_damage_max',
  'cold_damage_min',
  'cold_damage_max',
  'lightning_damage_min',
  'lightning_damage_max',
  'chaos_damage_min',
  'chaos_damage_max',
].join(',');

const ARMOUR_FIELDS = [
  'armour_min',
  'armour_max',
  'evasion_min',
  'evasion_max',
  'energy_shield_min',
  'energy_shield_max',
  'ward_min',
  'ward_max',
].join(',');

function buildWhereClause(filters: ItemFilters): string | undefined {
  const conditions: string[] = [];

  if (filters.class_id) {
    conditions.push(`class_id="${filters.class_id}"`);
  }
  if (filters.rarity_id) {
    conditions.push(`rarity_id="${filters.rarity_id}"`);
  }
  if (filters.min_level !== undefined) {
    conditions.push(`required_level>=${filters.min_level}`);
  }
  if (filters.max_level !== undefined) {
    conditions.push(`required_level<=${filters.max_level}`);
  }
  if (filters.search) {
    conditions.push(`name LIKE "%${filters.search}%"`);
  }

  return conditions.length > 0 ? conditions.join(' AND ') : undefined;
}

export async function getItems(filters: ItemFilters = {}, limit = 50, offset = 0): Promise<BaseItem[]> {
  return cargoQuery<BaseItem>({
    tables: 'items',
    fields: ITEM_FIELDS,
    where: buildWhereClause(filters),
    group_by: 'name',
    order_by: 'required_level ASC, name ASC',
    limit,
    offset,
  });
}

export async function getWeapons(classId?: string, limit = 100): Promise<WeaponItem[]> {
  const whereConditions: string[] = [];
  if (classId) {
    whereConditions.push(`items.class_id="${classId}"`);
  }

  const fields = `items.${ITEM_FIELDS.split(',').join(',items.')},weapons.${WEAPON_FIELDS.split(',').join(',weapons.')}`;

  return cargoQuery<WeaponItem>({
    tables: 'items,weapons',
    fields,
    join_on: 'items._pageID=weapons._pageID',
    where: whereConditions.length > 0 ? whereConditions.join(' AND ') : undefined,
    group_by: 'items.name',
    order_by: 'items.required_level ASC, items.name ASC',
    limit,
  });
}

export async function getArmours(classId?: string, limit = 100): Promise<ArmourItem[]> {
  const whereConditions: string[] = [];
  if (classId) {
    whereConditions.push(`items.class_id="${classId}"`);
  }

  const fields = `items.${ITEM_FIELDS.split(',').join(',items.')},armours.${ARMOUR_FIELDS.split(',').join(',armours.')}`;

  return cargoQuery<ArmourItem>({
    tables: 'items,armours',
    fields,
    join_on: 'items._pageID=armours._pageID',
    where: whereConditions.length > 0 ? whereConditions.join(' AND ') : undefined,
    group_by: 'items.name',
    order_by: 'items.required_level ASC, items.name ASC',
    limit,
  });
}

export async function getItemByName(name: string): Promise<BaseItem | null> {
  const results = await cargoQuery<BaseItem>({
    tables: 'items',
    fields: ITEM_FIELDS,
    where: `name="${name}"`,
    limit: 1,
  });

  return results[0] || null;
}

export async function getWeaponByName(name: string): Promise<WeaponItem | null> {
  const fields = `items.${ITEM_FIELDS.split(',').join(',items.')},weapons.${WEAPON_FIELDS.split(',').join(',weapons.')}`;

  const results = await cargoQuery<WeaponItem>({
    tables: 'items,weapons',
    fields,
    join_on: 'items._pageID=weapons._pageID',
    where: `items.name="${name}"`,
    limit: 1,
  });

  return results[0] || null;
}

export async function getArmourByName(name: string): Promise<ArmourItem | null> {
  const fields = `items.${ITEM_FIELDS.split(',').join(',items.')},armours.${ARMOUR_FIELDS.split(',').join(',armours.')}`;

  const results = await cargoQuery<ArmourItem>({
    tables: 'items,armours',
    fields,
    join_on: 'items._pageID=armours._pageID',
    where: `items.name="${name}"`,
    limit: 1,
  });

  return results[0] || null;
}

export async function getItemCategories(): Promise<Array<{ class_id: string; count: string }>> {
  return cargoQuery<{ class_id: string; count: string }>({
    tables: 'items',
    fields: 'class_id,COUNT(*)=count',
    group_by: 'class_id',
    order_by: 'count DESC',
    limit: 100,
  });
}

export async function searchItems(query: string, limit = 20): Promise<BaseItem[]> {
  return cargoQuery<BaseItem>({
    tables: 'items',
    fields: ITEM_FIELDS,
    where: `name LIKE "%${query}%"`,
    group_by: 'name',
    order_by: 'name ASC',
    limit,
  });
}

export async function getItemStats(itemName: string): Promise<ItemStats[]> {
  return cargoQuery<ItemStats>({
    tables: 'item_stats',
    fields: 'id,stat_text,min_value,max_value,is_implicit',
    where: `_pageName="${itemName}"`,
    limit: 50,
  });
}

export async function getItemMods(itemName: string): Promise<ItemMod[]> {
  return cargoQuery<ItemMod>({
    tables: 'item_mods',
    fields: 'id,mod_id,min_value,max_value,is_implicit',
    where: `_pageName="${itemName}"`,
    limit: 50,
  });
}

export async function getUniqueItems(classId?: string, limit = 100): Promise<BaseItem[]> {
  const whereConditions = ['rarity_id="unique"'];
  if (classId) {
    whereConditions.push(`class_id="${classId}"`);
  }

  return cargoQuery<BaseItem>({
    tables: 'items',
    fields: ITEM_FIELDS,
    where: whereConditions.join(' AND '),
    group_by: 'name',
    order_by: 'required_level ASC, name ASC',
    limit,
  });
}
