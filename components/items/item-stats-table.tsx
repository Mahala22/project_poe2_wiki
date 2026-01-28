import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { ArrowUpRightIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { getRarityColor, type BaseItem, type WeaponItem, type ArmourItem } from '@/lib/types/items';
import { getCategoryById } from '@/lib/constants/categories';
import Link from 'next/link';

interface ItemStatsTableProps {
  items: (BaseItem | WeaponItem | ArmourItem)[];
  categorySlug: string;
  type: 'weapon' | 'armour' | 'base';
}

function isWeaponItem(item: BaseItem): item is WeaponItem {
  return 'physical_damage_min' in item || 'attack_speed' in item;
}

function isArmourItem(item: BaseItem): item is ArmourItem {
  return 'armour_min' in item || 'evasion_min' in item || 'energy_shield_min' in item;
}

function formatDamage(min?: string | number | null, max?: string | number | null): string {
  if (min === undefined || min === null || max === undefined || max === null || min === '' || max === '') return '-';
  return `${min}-${max}`;
}

function formatPercent(value?: string | number | null): string {
  if (value === undefined || value === null || value === '') return '-';
  return `${value}%`;
}

function formatSpeed(value?: string | number | null): string {
  if (value === undefined || value === null || value === '') return '-';
  const num = typeof value === 'string' ? parseFloat(value) : value;
  return isNaN(num) ? '-' : num.toFixed(2);
}

export function ItemStatsTable({ items, categorySlug, type }: ItemStatsTableProps) {
  if (items.length === 0) {
    return (
      <div className="flex min-h-[200px] items-center justify-center rounded-lg border border-dashed">
        <p className="text-muted-foreground">No items found</p>
      </div>
    );
  }

  if (type === 'weapon') {
    return (
      <div className="overflow-x-auto rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-[200px]">Name</TableHead>
              <TableHead className="text-center">Level</TableHead>
              <TableHead className="text-center">Physical</TableHead>
              <TableHead className="text-center">Crit</TableHead>
              <TableHead className="text-center">APS</TableHead>
              <TableHead className="text-center">Str</TableHead>
              <TableHead className="text-center">Dex</TableHead>
              <TableHead className="text-center">Int</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => {
              const itemSlug = encodeURIComponent(item.name.replace(/\s+/g, '-'));
              const href = `/items/${categorySlug}/${itemSlug}`;
              const weapon = item as WeaponItem;

              return (
                <TableRow key={item.name}>
                  <TableCell>
                    <Badge asChild variant="outline" className={getRarityColor(item.rarity_id)}>
                      <Link
                        href={href}
                      >
                        {item.name}
                        <ArrowUpRightIcon data-icon="inline-end" />
                      </Link>
                    </Badge>

                  </TableCell>
                  <TableCell className="text-center font-mono">
                    {item.required_level || '-'}
                  </TableCell>
                  <TableCell className="text-center font-mono">
                    {formatDamage(weapon.physical_damage_min, weapon.physical_damage_max)}
                  </TableCell>
                  <TableCell className="text-center font-mono">
                    {formatPercent(weapon.critical_strike_chance)}
                  </TableCell>
                  <TableCell className="text-center font-mono">
                    {formatSpeed(weapon.attack_speed)}
                  </TableCell>
                  <TableCell className="text-center font-mono text-red-400">
                    {item.required_strength || '-'}
                  </TableCell>
                  <TableCell className="text-center font-mono text-green-400">
                    {item.required_dexterity || '-'}
                  </TableCell>
                  <TableCell className="text-center font-mono text-blue-400">
                    {item.required_intelligence || '-'}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    );
  }

  if (type === 'armour') {
    return (
      <div className="overflow-x-auto rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-[200px]">Name</TableHead>
              <TableHead className="text-center">Level</TableHead>
              <TableHead className="text-center">Armour</TableHead>
              <TableHead className="text-center">Evasion</TableHead>
              <TableHead className="text-center">ES</TableHead>
              <TableHead className="text-center">Ward</TableHead>
              <TableHead className="text-center">Str</TableHead>
              <TableHead className="text-center">Dex</TableHead>
              <TableHead className="text-center">Int</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => {
              const itemSlug = encodeURIComponent(item.name.replace(/\s+/g, '-'));
              const href = `/items/${categorySlug}/${itemSlug}`;
              const armour = item as ArmourItem;

              return (
                <TableRow key={item.name}>
                  <TableCell>
                    <Link
                      href={href}
                      className={cn(
                        'font-medium hover:underline',
                        getRarityColor(item.rarity_id)
                      )}
                    >
                      {item.name}
                    </Link>
                  </TableCell>
                  <TableCell className="text-center font-mono">
                    {item.required_level || '-'}
                  </TableCell>
                  <TableCell className="text-center font-mono text-red-400">
                    {armour.armour_min || '-'}
                  </TableCell>
                  <TableCell className="text-center font-mono text-green-400">
                    {armour.evasion_min || '-'}
                  </TableCell>
                  <TableCell className="text-center font-mono text-blue-400">
                    {armour.energy_shield_min || '-'}
                  </TableCell>
                  <TableCell className="text-center font-mono text-purple-400">
                    {armour.ward_min || '-'}
                  </TableCell>
                  <TableCell className="text-center font-mono text-red-400">
                    {item.required_strength || '-'}
                  </TableCell>
                  <TableCell className="text-center font-mono text-green-400">
                    {item.required_dexterity || '-'}
                  </TableCell>
                  <TableCell className="text-center font-mono text-blue-400">
                    {item.required_intelligence || '-'}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    );
  }

  // Base items table
  return (
    <div className="overflow-x-auto rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="w-[200px]">Name</TableHead>
            <TableHead>Type</TableHead>
            <TableHead className="text-center">Level</TableHead>
            <TableHead className="text-center">Str</TableHead>
            <TableHead className="text-center">Dex</TableHead>
            <TableHead className="text-center">Int</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((item) => {
            const category = getCategoryById(item.class_id);
            const itemSlug = encodeURIComponent(item.name.replace(/\s+/g, '-'));
            const href = `/items/${categorySlug}/${itemSlug}`;

            return (
              <TableRow key={item.name}>
                <TableCell>
                  <Link
                    href={href}
                    className={cn(
                      'font-medium hover:underline',
                      getRarityColor(item.rarity_id)
                    )}
                  >
                    {item.name}
                  </Link>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {category?.name || item.class_id}
                </TableCell>
                <TableCell className="text-center font-mono">
                  {item.required_level || '-'}
                </TableCell>
                <TableCell className="text-center font-mono text-red-400">
                  {item.required_strength || '-'}
                </TableCell>
                <TableCell className="text-center font-mono text-green-400">
                  {item.required_dexterity || '-'}
                </TableCell>
                <TableCell className="text-center font-mono text-blue-400">
                  {item.required_intelligence || '-'}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
