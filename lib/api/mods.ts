import { cargoQuery, cargoQueryAll } from './cargo';

export interface Mod {
  id: string;
  name?: string;
  mod_type?: string;
  domain?: string;
  generation_type?: number; // Numeric values: 1, 2, 3, etc.
  stat_text?: string;
  required_level?: number;
  tags?: string;
}

export interface ModFilters {
  domain?: string;
  generation_type?: number; // Use numeric values
  mod_type?: string;
  search?: string;
  min_level?: number;
  max_level?: number;
}

// Generation type mappings (based on common PoE patterns)
// These are approximate - the actual values need verification from the wiki
export const GENERATION_TYPE = {
  PREFIX: 1,
  SUFFIX: 2,
  UNIQUE: 3,
  IMPLICIT: 4,
  CORRUPTED: 5,
  // Add more as discovered
} as const;

export function getGenerationTypeName(type: number | undefined): string {
  switch (type) {
    case 1: return 'Prefix';
    case 2: return 'Suffix';
    case 3: return 'Unique';
    case 4: return 'Implicit';
    case 5: return 'Corrupted';
    default: return type !== undefined ? `Type ${type}` : 'Unknown';
  }
}

const MOD_FIELDS = [
  'id',
  'name',
  'mod_type',
  'domain',
  'generation_type',
  'stat_text',
  'required_level',
  'tags',
].join(',');

function buildModWhereClause(filters: ModFilters): string | undefined {
  const conditions: string[] = [];

  if (filters.domain) {
    conditions.push(`domain="${filters.domain}"`);
  }
  if (filters.generation_type !== undefined) {
    conditions.push(`generation_type=${filters.generation_type}`);
  }
  if (filters.mod_type) {
    conditions.push(`mod_type="${filters.mod_type}"`);
  }
  if (filters.search) {
    conditions.push(`stat_text LIKE "%${filters.search}%"`);
  }
  if (filters.min_level !== undefined) {
    conditions.push(`required_level>=${filters.min_level}`);
  }
  if (filters.max_level !== undefined) {
    conditions.push(`required_level<=${filters.max_level}`);
  }

  return conditions.length > 0 ? conditions.join(' AND ') : undefined;
}

export async function getMods(filters: ModFilters = {}, limit = 50, offset = 0): Promise<Mod[]> {
  return cargoQuery<Mod>({
    tables: 'mods',
    fields: MOD_FIELDS,
    where: buildModWhereClause(filters),
    order_by: 'required_level ASC, id ASC',
    limit,
    offset,
  });
}

export async function getModById(id: string): Promise<Mod | null> {
  const results = await cargoQuery<Mod>({
    tables: 'mods',
    fields: MOD_FIELDS,
    where: `id="${id}"`,
    limit: 1,
  });

  return results[0] || null;
}

export async function getModsByDomain(domain: string, limit = 100): Promise<Mod[]> {
  return cargoQuery<Mod>({
    tables: 'mods',
    fields: MOD_FIELDS,
    where: `domain="${domain}"`,
    order_by: 'required_level ASC',
    limit,
  });
}

export async function getModsByGenerationType(genType: number, limit = 100): Promise<Mod[]> {
  return cargoQuery<Mod>({
    tables: 'mods',
    fields: MOD_FIELDS,
    where: `generation_type=${genType}`,
    order_by: 'required_level ASC',
    limit,
  });
}

export async function searchMods(query: string, limit = 20): Promise<Mod[]> {
  return cargoQuery<Mod>({
    tables: 'mods',
    fields: MOD_FIELDS,
    where: `stat_text LIKE "%${query}%" OR id LIKE "%${query}%"`,
    order_by: 'required_level ASC',
    limit,
  });
}

export async function getModDomains(): Promise<Array<{ domain: string; count: string }>> {
  return cargoQuery<{ domain: string; count: string }>({
    tables: 'mods',
    fields: 'domain,COUNT(*)=count',
    group_by: 'domain',
    order_by: 'count DESC',
    limit: 50,
  });
}

export async function getModGenerationTypes(): Promise<Array<{ generation_type: number; count: string }>> {
  return cargoQuery<{ generation_type: number; count: string }>({
    tables: 'mods',
    fields: 'generation_type,COUNT(*)=count',
    group_by: 'generation_type',
    order_by: 'count DESC',
    limit: 50,
  });
}
