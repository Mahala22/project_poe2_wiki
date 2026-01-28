'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CATEGORY_GROUPS, type ItemCategory } from '@/lib/constants/categories';

interface CategoryNavProps {
  className?: string;
}

interface CategoryCardProps {
  category: ItemCategory;
  isActive: boolean;
}

function CategoryCard({ category, isActive }: CategoryCardProps) {
  const Icon = category.icon;

  return (
    <Link href={`/items/${category.slug}`}>
      <Card
        className={cn(
          'transition-all hover:border-primary/50 hover:shadow-md',
          isActive && 'border-primary bg-primary/5'
        )}
      >
        <CardContent className="flex items-center gap-3 p-3">
          <div
            className={cn(
              'flex h-8 w-8 items-center justify-center rounded-md bg-muted',
              isActive && 'bg-primary/10'
            )}
          >
            <Icon className={cn('h-4 w-4', isActive && 'text-primary')} />
          </div>
          <span
            className={cn(
              'text-sm font-medium',
              isActive ? 'text-primary' : 'text-muted-foreground'
            )}
          >
            {category.name}
          </span>
        </CardContent>
      </Card>
    </Link>
  );
}

export function CategoryNav({ className }: CategoryNavProps) {
  const pathname = usePathname();
  const currentSlug = pathname?.split('/')[2];

  return (
    <div className={cn('space-y-6', className)}>
      {CATEGORY_GROUPS.map((group) => (
        <div key={group.name}>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            {group.name}
          </h3>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {group.categories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                isActive={currentSlug === category.slug}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function CategoryNavCompact({ className }: CategoryNavProps) {
  const pathname = usePathname();
  const currentSlug = pathname?.split('/')[2];

  return (
    <div className={cn('flex flex-wrap gap-2', className)}>
      {CATEGORY_GROUPS.flatMap((group) =>
        group.categories.map((category) => {
          const isActive = currentSlug === category.slug;
          const Icon = category.icon;

          return (
            <Link
              key={category.id}
              href={`/items/${category.slug}`}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-sm transition-colors',
                isActive
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'border-border text-muted-foreground hover:border-primary/50 hover:text-foreground'
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              {category.name}
            </Link>
          );
        })
      )}
    </div>
  );
}
