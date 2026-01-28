import { cargoQuery } from './cargo';

export interface SkillGem {
  _pageName?: string;
  name: string;
  class_id: string;
  required_level?: number;
  inventory_icon?: string;
  tags?: string;
  implicit_stat_text?: string;
}

export interface GemFilters {
  is_support?: boolean;
  search?: string;
  min_level?: number;
  max_level?: number;
}

// Query gems from items table using class_id filter
const GEM_FIELDS = [
  'name',
  'class_id',
  'required_level',
  'inventory_icon',
  'tags',
  'implicit_stat_text',
].join(',');

function buildGemWhereClause(filters: GemFilters, isSupport?: boolean): string {
  const conditions: string[] = [];

  // Base condition: must be a gem
  if (isSupport === true) {
    conditions.push('class_id="Support Skill Gem"');
  } else if (isSupport === false) {
    conditions.push('class_id="Active Skill Gem"');
  } else {
    conditions.push('class_id LIKE "%Skill Gem%"');
  }

  if (filters.search) {
    conditions.push(`name LIKE "%${filters.search}%"`);
  }
  if (filters.min_level !== undefined) {
    conditions.push(`required_level>=${filters.min_level}`);
  }
  if (filters.max_level !== undefined) {
    conditions.push(`required_level<=${filters.max_level}`);
  }

  return conditions.join(' AND ');
}

export async function getGems(filters: GemFilters = {}, limit = 100, offset = 0): Promise<SkillGem[]> {
  return cargoQuery<SkillGem>({
    tables: 'items',
    fields: GEM_FIELDS,
    where: buildGemWhereClause(filters),
    group_by: 'name',
    order_by: 'required_level ASC, name ASC',
    limit,
    offset,
  });
}

export async function getActiveGems(limit = 100): Promise<SkillGem[]> {
  // Active gems have class_id = "Active Skill Gem"
  return cargoQuery<SkillGem>({
    tables: 'items',
    fields: GEM_FIELDS,
    where: 'class_id="Active Skill Gem"',
    group_by: 'name',
    order_by: 'required_level ASC, name ASC',
    limit,
  });
}

export async function getSupportGems(limit = 100): Promise<SkillGem[]> {
  // Support gems have class_id = "Support Skill Gem"
  return cargoQuery<SkillGem>({
    tables: 'items',
    fields: GEM_FIELDS,
    where: 'class_id="Support Skill Gem"',
    group_by: 'name',
    order_by: 'required_level ASC, name ASC',
    limit,
  });
}

export async function getGemByName(name: string): Promise<SkillGem | null> {
  const results = await cargoQuery<SkillGem>({
    tables: 'items',
    fields: GEM_FIELDS,
    where: `name="${name}" AND class_id LIKE "%Skill Gem%"`,
    limit: 1,
  });

  return results[0] || null;
}

export async function searchGems(query: string, limit = 20): Promise<SkillGem[]> {
  return cargoQuery<SkillGem>({
    tables: 'items',
    fields: GEM_FIELDS,
    where: `name LIKE "%${query}%" AND class_id LIKE "%Skill Gem%"`,
    group_by: 'name',
    order_by: 'name ASC',
    limit,
  });
}
