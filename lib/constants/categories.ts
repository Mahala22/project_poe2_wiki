import {
  Sword,
  Shield,
  Gem,
  Sparkles,
  FlaskConical,
  Coins,
  Target,
  Crosshair,
  Wand2,
  Zap,
  type LucideIcon
} from 'lucide-react';

export interface ItemCategory {
  id: string;
  name: string;
  slug: string;
  icon: LucideIcon;
  description?: string;
  subcategories?: string[];
}

export const WEAPON_CATEGORIES: ItemCategory[] = [
  {
    id: 'Claw',
    name: 'Claws',
    slug: 'claws',
    icon: Target,
    description: 'Fast dual-wielded weapons with high attack speed'
  },
  {
    id: 'Dagger',
    name: 'Daggers',
    slug: 'daggers',
    icon: Crosshair,
    description: 'High critical strike chance melee weapons'
  },
  {
    id: 'One Hand Sword',
    name: 'One-Handed Swords',
    slug: 'one-hand-swords',
    icon: Sword,
    description: 'Versatile one-handed slashing weapons'
  },
  {
    id: 'Two Hand Sword',
    name: 'Two-Handed Swords',
    slug: 'two-hand-swords',
    icon: Sword,
    description: 'Heavy two-handed slashing weapons'
  },
  {
    id: 'One Hand Axe',
    name: 'One-Handed Axes',
    slug: 'one-hand-axes',
    icon: Sword,
    description: 'Fast one-handed chopping weapons'
  },
  {
    id: 'Two Hand Axe',
    name: 'Two-Handed Axes',
    slug: 'two-hand-axes',
    icon: Sword,
    description: 'Heavy two-handed chopping weapons'
  },
  {
    id: 'One Hand Mace',
    name: 'One-Handed Maces',
    slug: 'one-hand-maces',
    icon: Sword,
    description: 'One-handed blunt weapons'
  },
  {
    id: 'Two Hand Mace',
    name: 'Two-Handed Maces',
    slug: 'two-hand-maces',
    icon: Sword,
    description: 'Heavy two-handed blunt weapons'
  },
  {
    id: 'Bow',
    name: 'Bows',
    slug: 'bows',
    icon: Target,
    description: 'Two-handed ranged weapons'
  },
  {
    id: 'Crossbow',
    name: 'Crossbows',
    slug: 'crossbows',
    icon: Crosshair,
    description: 'Two-handed mechanical ranged weapons'
  },
  {
    id: 'Warstaff',
    name: 'Quarterstaves',
    slug: 'quarterstaves',
    icon: Wand2,
    description: 'Two-handed hybrid spell/melee weapons'
  },
  {
    id: 'Staff',
    name: 'Staves',
    slug: 'staves',
    icon: Wand2,
    description: 'Two-handed spell casting weapons'
  },
  {
    id: 'Wand',
    name: 'Wands',
    slug: 'wands',
    icon: Wand2,
    description: 'One-handed spell casting weapons'
  },
  {
    id: 'Sceptre',
    name: 'Sceptres',
    slug: 'sceptres',
    icon: Wand2,
    description: 'One-handed elemental weapons'
  },
  {
    id: 'Spear',
    name: 'Spears',
    slug: 'spears',
    icon: Sword,
    description: 'Two-handed polearm weapons'
  },
  {
    id: 'Flail',
    name: 'Flails',
    slug: 'flails',
    icon: Sword,
    description: 'One-handed chain weapons'
  },
];

export const ARMOUR_CATEGORIES: ItemCategory[] = [
  {
    id: 'Helmet',
    name: 'Helmets',
    slug: 'helmets',
    icon: Shield,
    description: 'Head protection equipment'
  },
  {
    id: 'Body Armour',
    name: 'Body Armours',
    slug: 'body-armours',
    icon: Shield,
    description: 'Chest protection equipment'
  },
  {
    id: 'Gloves',
    name: 'Gloves',
    slug: 'gloves',
    icon: Shield,
    description: 'Hand protection equipment'
  },
  {
    id: 'Boots',
    name: 'Boots',
    slug: 'boots',
    icon: Shield,
    description: 'Foot protection equipment'
  },
  {
    id: 'Shield',
    name: 'Shields',
    slug: 'shields',
    icon: Shield,
    description: 'Off-hand defensive equipment'
  },
  {
    id: 'Focus',
    name: 'Foci',
    slug: 'foci',
    icon: Sparkles,
    description: 'Off-hand spell casting focus'
  },
  {
    id: 'Quiver',
    name: 'Quivers',
    slug: 'quivers',
    icon: Target,
    description: 'Off-hand equipment for bows'
  },
];

export const ACCESSORY_CATEGORIES: ItemCategory[] = [
  {
    id: 'Ring',
    name: 'Rings',
    slug: 'rings',
    icon: Sparkles,
    description: 'Finger accessories'
  },
  {
    id: 'Amulet',
    name: 'Amulets',
    slug: 'amulets',
    icon: Sparkles,
    description: 'Neck accessories'
  },
  {
    id: 'Belt',
    name: 'Belts',
    slug: 'belts',
    icon: Sparkles,
    description: 'Waist accessories'
  },
];

export const OTHER_CATEGORIES: ItemCategory[] = [
  {
    id: 'Active Skill Gem',
    name: 'Skill Gems',
    slug: 'skill-gems',
    icon: Gem,
    description: 'Active skill gems'
  },
  {
    id: 'Support Skill Gem',
    name: 'Support Gems',
    slug: 'support-gems',
    icon: Gem,
    description: 'Support skill gems'
  },
  {
    id: 'LifeFlask',
    name: 'Flasks',
    slug: 'flasks',
    icon: FlaskConical,
    description: 'Consumable items'
  },
  {
    id: 'StackableCurrency',
    name: 'Currency',
    slug: 'currency',
    icon: Coins,
    description: 'Currency items'
  },
  {
    id: 'Jewel',
    name: 'Jewels',
    slug: 'jewels',
    icon: Sparkles,
    description: 'Socket-able passive items'
  },
];

export const ALL_CATEGORIES = [
  ...WEAPON_CATEGORIES,
  ...ARMOUR_CATEGORIES,
  ...ACCESSORY_CATEGORIES,
  ...OTHER_CATEGORIES,
];

export const CATEGORY_GROUPS = [
  { name: 'Weapons', categories: WEAPON_CATEGORIES },
  { name: 'Armour', categories: ARMOUR_CATEGORIES },
  { name: 'Accessories', categories: ACCESSORY_CATEGORIES },
  { name: 'Other', categories: OTHER_CATEGORIES },
];

export function getCategoryBySlug(slug: string): ItemCategory | undefined {
  return ALL_CATEGORIES.find(cat => cat.slug === slug);
}

export function getCategoryById(id: string): ItemCategory | undefined {
  return ALL_CATEGORIES.find(cat => cat.id === id);
}

export function isWeaponCategory(classId: string): boolean {
  return WEAPON_CATEGORIES.some(cat => cat.id === classId);
}

export function isArmourCategory(classId: string): boolean {
  return ARMOUR_CATEGORIES.some(cat => cat.id === classId);
}
