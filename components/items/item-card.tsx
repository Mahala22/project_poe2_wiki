import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { getRarityColor, type BaseItem, type WeaponItem, type ArmourItem } from '@/lib/types/items';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardTitle } from '@/components/ui/card';
import { getCategoryById } from '@/lib/constants/categories';
import { getWikiImageUrl } from '@/lib/constants/wiki';

interface ItemCardProps {
  item: BaseItem | WeaponItem | ArmourItem;
  href?: string;
  showStats?: boolean;
  className?: string;
}

function getImageUrl(inventoryIcon: string | undefined): string | null {
  if (!inventoryIcon) return null;
  // Wiki images are usually in format: File:ItemName inventory icon.png
  // We need to construct the proper URL
  const cleanName = inventoryIcon.replace(/^File:/, '');
  return getWikiImageUrl(cleanName);
}

function isWeaponItem(item: BaseItem): item is WeaponItem {
  return 'physical_damage_min' in item || 'attack_speed' in item;
}

function isArmourItem(item: BaseItem): item is ArmourItem {
  return 'armour_min' in item || 'evasion_min' in item || 'energy_shield_min' in item;
}

export function ItemCard({ item, href, showStats = true, className }: ItemCardProps) {
  const imageUrl = getImageUrl(item.inventory_icon);
  const rarityColor = getRarityColor(item.rarity_id);
  const category = getCategoryById(item.class_id);

  const content = (
    <Card className={cn(
      'group overflow-hidden transition-all hover:border-primary/50 hover:shadow-lg',
      className
    )}>
      <CardContent className="p-4">
        <div className="flex flex-col items-center gap-3">
          {/* Item Image */}
          <div className="relative h-20 w-20 flex-shrink-0">
            {imageUrl ? (
              <Image
                src={imageUrl}
                alt={item.name}
                fill
                className="object-contain"
                unoptimized // Wiki images might have caching issues
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center rounded bg-muted">
                <span className="text-3xl text-muted-foreground">?</span>
              </div>
            )}
          </div>

          {/* Item Info */}
          <div className="flex flex-col items-center gap-1 text-center">
            {/* <h3 className={cn('text-sm font-semibold leading-tight', rarityColor)}>
              {item.name}
            </h3> */}
            <CardTitle className={rarityColor}>{item.name}</CardTitle>

            {item.class_id && (
              <span className="text-xs text-muted-foreground">
                {category?.name || item.class_id}
              </span>
            )}

            {showStats && (
              <div className="mt-2 flex flex-wrap justify-center gap-1">
                {item.required_level && (
                  <Badge variant="outline" className="text-xs">
                    Lvl {item.required_level}
                  </Badge>
                )}

                {isWeaponItem(item) && item.physical_damage_min !== undefined && item.physical_damage_max !== undefined && (
                  <Badge variant="outline" className="text-xs">
                    {item.physical_damage_min}-{item.physical_damage_max}
                  </Badge>
                )}

                {isArmourItem(item) && (
                  <>
                    {item.armour_min !== undefined && (
                      <Badge variant="outline" className="text-xs">
                        AR {item.armour_min}
                      </Badge>
                    )}
                    {item.evasion_min !== undefined && (
                      <Badge variant="outline" className="text-xs">
                        EV {item.evasion_min}
                      </Badge>
                    )}
                    {item.energy_shield_min !== undefined && (
                      <Badge variant="outline" className="text-xs">
                        ES {item.energy_shield_min}
                      </Badge>
                    )}
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }

  return content;
}
