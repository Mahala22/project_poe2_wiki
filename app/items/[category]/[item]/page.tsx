import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Suspense } from 'react';
import { ChevronRight, ExternalLink } from 'lucide-react';
import { Sidebar } from '@/components/layout/sidebar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { getCategoryBySlug, isWeaponCategory, isArmourCategory } from '@/lib/constants/categories';
import { getWeaponByName, getArmourByName, getItemByName, getItemStats, getItemMods } from '@/lib/api/items';
import { getRarityColor, type BaseItem, type WeaponItem, type ArmourItem } from '@/lib/types/items';
import { cn } from '@/lib/utils';
import { getWikiImageUrl, getWikiPageUrl } from '@/lib/constants/wiki';

interface ItemPageProps {
  params: Promise<{
    category: string;
    item: string;
  }>;
}

function getImageUrl(inventoryIcon: string | undefined): string | null {
  if (!inventoryIcon) return null;
  const cleanName = inventoryIcon.replace(/^File:/, '');
  return getWikiImageUrl(cleanName);
}

function isWeaponItem(item: BaseItem): item is WeaponItem {
  return 'physical_damage_min' in item || 'attack_speed' in item;
}

function isArmourItem(item: BaseItem): item is ArmourItem {
  return 'armour_min' in item || 'evasion_min' in item || 'energy_shield_min' in item;
}

export async function generateMetadata({ params }: ItemPageProps): Promise<Metadata> {
  const { item: itemSlug, category: categorySlug } = await params;
  const itemName = decodeURIComponent(itemSlug).replace(/-/g, ' ');
  const category = getCategoryBySlug(categorySlug);

  return {
    title: `${itemName} - ${category?.name || 'Item'}`,
    description: `View ${itemName} stats, requirements, and modifiers in Path of Exile 2.`,
  };
}

async function ItemContent({ categorySlug, itemSlug }: { categorySlug: string; itemSlug: string }) {
  const category = getCategoryBySlug(categorySlug);
  const itemName = decodeURIComponent(itemSlug).replace(/-/g, ' ');

  if (!category) {
    notFound();
  }

  let item: BaseItem | WeaponItem | ArmourItem | null = null;

  try {
    if (isWeaponCategory(category.id)) {
      item = await getWeaponByName(itemName);
    } else if (isArmourCategory(category.id)) {
      item = await getArmourByName(itemName);
    }

    // Fallback to generic item search
    if (!item) {
      item = await getItemByName(itemName);
    }
  } catch (error) {
    console.error('Failed to fetch item:', error);
  }

  if (!item) {
    notFound();
  }

  const imageUrl = getImageUrl(item.inventory_icon);
  const rarityColor = getRarityColor(item.rarity_id);
  const wikiUrl = item._pageName
    ? getWikiPageUrl(item._pageName)
    : null;

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground">
        <Link href="/items" className="hover:text-foreground">
          Items
        </Link>
        <ChevronRight className="h-4 w-4" />
        <Link href={`/items/${categorySlug}`} className="hover:text-foreground">
          {category.name}
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className={rarityColor}>{item.name}</span>
      </nav>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Info Card */}
        <Card className="lg:col-span-2">
          <CardContent className="p-6">
            <div className="flex flex-col gap-6 sm:flex-row">
              {/* Item Image */}
              <div className="flex justify-center sm:justify-start">
                <div className="relative h-32 w-32 rounded-lg border bg-card">
                  {imageUrl ? (
                    <Image
                      src={imageUrl}
                      alt={item.name}
                      fill
                      className="object-contain p-2"
                      unoptimized
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <span className="text-4xl text-muted-foreground">?</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Item Details */}
              <div className="flex-1 space-y-4">
                <div>
                  <CardTitle className={rarityColor}>{item.name}</CardTitle>
                  <p className="text-muted-foreground">{category.name}</p>
                </div>

                {/* Weapon Stats */}
                {isWeaponItem(item) && (
                  <div className="space-y-2">
                    {(item.physical_damage_min !== undefined && item.physical_damage_max !== undefined) && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Physical Damage</span>
                        <span className="font-mono">
                          {item.physical_damage_min}-{item.physical_damage_max}
                        </span>
                      </div>
                    )}
                    {item.critical_strike_chance !== undefined && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Critical Strike Chance</span>
                        <span className="font-mono">{item.critical_strike_chance}%</span>
                      </div>
                    )}
                    {item.attack_speed != null && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Attacks per Second</span>
                        <span className="font-mono">{Number(item.attack_speed).toFixed(2)}</span>
                      </div>
                    )}
                    {item.weapon_range !== undefined && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Weapon Range</span>
                        <span className="font-mono">{item.weapon_range}</span>
                      </div>
                    )}
                  </div>
                )}

                {/* Armour Stats */}
                {isArmourItem(item) && (
                  <div className="space-y-2">
                    {item.armour_min !== undefined && item.armour_min > 0 && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Armour</span>
                        <span className="font-mono text-red-400">
                          {item.armour_min}{item.armour_max && item.armour_max !== item.armour_min ? `-${item.armour_max}` : ''}
                        </span>
                      </div>
                    )}
                    {item.evasion_min !== undefined && item.evasion_min > 0 && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Evasion</span>
                        <span className="font-mono text-green-400">
                          {item.evasion_min}{item.evasion_max && item.evasion_max !== item.evasion_min ? `-${item.evasion_max}` : ''}
                        </span>
                      </div>
                    )}
                    {item.energy_shield_min !== undefined && item.energy_shield_min > 0 && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Energy Shield</span>
                        <span className="font-mono text-blue-400">
                          {item.energy_shield_min}{item.energy_shield_max && item.energy_shield_max !== item.energy_shield_min ? `-${item.energy_shield_max}` : ''}
                        </span>
                      </div>
                    )}
                    {item.ward_min !== undefined && item.ward_min > 0 && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Ward</span>
                        <span className="font-mono text-purple-400">
                          {item.ward_min}{item.ward_max && item.ward_max !== item.ward_min ? `-${item.ward_max}` : ''}
                        </span>
                      </div>
                    )}
                  </div>
                )}

                {/* Implicit Mods */}
                {item.implicit_stat_text && (
                  <>
                    <Separator />
                    <div className="text-cyan-400">
                      {item.implicit_stat_text}
                    </div>
                  </>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Requirements Card */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Requirements</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {item.required_level && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Level</span>
                <span className="font-mono">{item.required_level}</span>
              </div>
            )}
            {item.required_strength && item.required_strength > 0 && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Strength</span>
                <span className="font-mono text-red-400">{item.required_strength}</span>
              </div>
            )}
            {item.required_dexterity && item.required_dexterity > 0 && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Dexterity</span>
                <span className="font-mono text-green-400">{item.required_dexterity}</span>
              </div>
            )}
            {item.required_intelligence && item.required_intelligence > 0 && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Intelligence</span>
                <span className="font-mono text-blue-400">{item.required_intelligence}</span>
              </div>
            )}

            <Separator />

            {item.drop_level && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Drop Level</span>
                <span className="font-mono">{item.drop_level}</span>
              </div>
            )}

            {item.tags && (
              <div className="space-y-2">
                <span className="text-sm text-muted-foreground">Tags</span>
                <div className="flex flex-wrap gap-1">
                  {item.tags.split(',').map((tag) => (
                    <Badge key={tag.trim()} variant="outline" className="text-xs">
                      {tag.trim()}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {wikiUrl && (
              <>
                <Separator />
                <Button variant="outline" className="w-full" asChild>
                  <a href={wikiUrl} target="_blank" rel="noopener noreferrer">
                    View on Wiki
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-5 w-64" />
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardContent className="p-6">
            <div className="flex gap-6">
              <Skeleton className="h-32 w-32 rounded-lg" />
              <div className="flex-1 space-y-4">
                <Skeleton className="h-8 w-48" />
                <Skeleton className="h-4 w-32" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <Skeleton className="h-5 w-24" />
          </CardHeader>
          <CardContent className="space-y-3">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default async function ItemPage({ params }: ItemPageProps) {
  const { category: categorySlug, item: itemSlug } = await params;

  return (
    <div className="flex">
      <Sidebar className="hidden lg:block" />
      <div className="flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <Suspense fallback={<LoadingSkeleton />}>
            <ItemContent categorySlug={categorySlug} itemSlug={itemSlug} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
