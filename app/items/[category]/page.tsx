import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { Sidebar } from '@/components/layout/sidebar';
import { ItemStatsTable } from '@/components/items/item-stats-table';
import { ItemGrid } from '@/components/items/item-grid';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getCategoryBySlug, isWeaponCategory, isArmourCategory } from '@/lib/constants/categories';
import { getWeapons, getArmours, getItems, getUniqueItems } from '@/lib/api/items';
import type { BaseItem, WeaponItem, ArmourItem } from '@/lib/types/items';

interface CategoryPageProps {
  params: Promise<{
    category: string;
  }>;
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category: categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);

  if (!category) {
    return {
      title: 'Category Not Found',
    };
  }

  return {
    title: category.name,
    description: `Browse all ${category.name} in Path of Exile 2. View stats, requirements, and more.`,
  };
}

async function CategoryContent({ categorySlug }: { categorySlug: string }) {
  const category = getCategoryBySlug(categorySlug);

  if (!category) {
    notFound();
  }

  let items: (BaseItem | WeaponItem | ArmourItem)[] = [];
  let uniqueItems: BaseItem[] = [];
  let tableType: 'weapon' | 'armour' | 'base' = 'base';

  try {
    if (isWeaponCategory(category.id)) {
      items = await getWeapons(category.id, 200);
      tableType = 'weapon';
    } else if (isArmourCategory(category.id)) {
      items = await getArmours(category.id, 200);
      tableType = 'armour';
    } else {
      items = await getItems({ class_id: category.id }, 200);
    }

    uniqueItems = await getUniqueItems(category.id, 100);
  } catch (error) {
    console.error('Failed to fetch items:', error);
  }

  const Icon = category.icon;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
          <Icon className="h-7 w-7 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{category.name}</h1>
          <p className="text-muted-foreground">{category.description}</p>
          <div className="mt-2 flex gap-2">
            <Badge variant="outline">{items.length} Base Items</Badge>
            {uniqueItems.length > 0 && (
              <Badge variant="outline" className="text-orange-400 border-orange-400/50">
                {uniqueItems.length} Uniques
              </Badge>
            )}
          </div>
        </div>
      </div>

      {/* Content Tabs */}
      <Tabs defaultValue="table" className="space-y-4">
        <TabsList>
          <TabsTrigger value="table">Table View</TabsTrigger>
          <TabsTrigger value="grid">Grid View</TabsTrigger>
          {uniqueItems.length > 0 && (
            <TabsTrigger value="uniques">Unique Items</TabsTrigger>
          )}
        </TabsList>

        <TabsContent value="table" className="space-y-4">
          <ItemStatsTable
            items={items}
            categorySlug={categorySlug}
            type={tableType}
          />
        </TabsContent>

        <TabsContent value="grid" className="space-y-4">
          <ItemGrid
            items={items}
            categorySlug={categorySlug}
          />
        </TabsContent>

        {uniqueItems.length > 0 && (
          <TabsContent value="uniques" className="space-y-4">
            <ItemGrid
              items={uniqueItems}
              categorySlug={categorySlug}
            />
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="space-y-6">
      <div className="flex items-start gap-4">
        <Skeleton className="h-14 w-14 rounded-xl" />
        <div className="space-y-2">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-4 w-72" />
          <div className="flex gap-2 pt-1">
            <Skeleton className="h-5 w-24 rounded-full" />
            <Skeleton className="h-5 w-24 rounded-full" />
          </div>
        </div>
      </div>
      <Skeleton className="h-10 w-72" />
      <Skeleton className="h-[400px] w-full rounded-lg" />
    </div>
  );
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category: categorySlug } = await params;

  return (
    <div className="flex">
      <Sidebar className="hidden lg:block" />
      <div className="flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <Suspense fallback={<LoadingSkeleton />}>
            <CategoryContent categorySlug={categorySlug} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
