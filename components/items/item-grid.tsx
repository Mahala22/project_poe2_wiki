'use client';

import { ItemCard } from './item-card';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent } from '@/components/ui/card';
import type { BaseItem, WeaponItem, ArmourItem } from '@/lib/types/items';
import { getCategoryBySlug } from '@/lib/constants/categories';

interface ItemGridProps {
  items: (BaseItem | WeaponItem | ArmourItem)[];
  categorySlug?: string;
  loading?: boolean;
  emptyMessage?: string;
}

function ItemCardSkeleton() {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex flex-col items-center gap-3">
          <Skeleton className="h-20 w-20 rounded" />
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-3 w-16" />
          <div className="flex gap-1">
            <Skeleton className="h-5 w-12 rounded-full" />
            <Skeleton className="h-5 w-12 rounded-full" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function ItemGrid({ items, categorySlug, loading = false, emptyMessage = 'No items found' }: ItemGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {Array.from({ length: 12 }).map((_, i) => (
          <ItemCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex min-h-[200px] items-center justify-center rounded-lg border border-dashed">
        <p className="text-muted-foreground">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
      {items.map((item) => {
        const slug = categorySlug || getCategoryBySlug(item.class_id?.toLowerCase().replace(/\s+/g, '-'))?.slug;
        const itemSlug = encodeURIComponent(item.name.replace(/\s+/g, '-'));
        const href = slug ? `/items/${slug}/${itemSlug}` : undefined;

        return (
          <ItemCard
            key={item._pageName || item.name}
            item={item}
            href={href}
          />
        );
      })}
    </div>
  );
}
