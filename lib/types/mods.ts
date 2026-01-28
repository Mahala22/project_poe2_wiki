export interface Mod {
  id: string;
  name?: string;
  mod_type?: string;
  domain?: string;
  generation_type?: number; // Numeric values
  stat_text?: string;
  required_level?: number;
  tags?: string;
}

export interface ModFilters {
  domain?: string;
  generation_type?: number;
  mod_type?: string;
  search?: string;
  min_level?: number;
  max_level?: number;
}

// Generation type numeric values (approximate mapping)
export const GENERATION_TYPE_COLORS: Record<number, string> = {
  1: 'text-blue-400',   // Prefix
  2: 'text-green-400',  // Suffix
  3: 'text-orange-400', // Unique
  4: 'text-cyan-400',   // Implicit
  5: 'text-red-400',    // Corrupted
};

export function getGenerationTypeColor(type: number | undefined): string {
  if (type === undefined) return 'text-zinc-400';
  return GENERATION_TYPE_COLORS[type] || 'text-zinc-400';
}
