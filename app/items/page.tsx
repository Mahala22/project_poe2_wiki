import type { Metadata } from 'next';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Sidebar } from '@/components/layout/sidebar';
import { CATEGORY_GROUPS } from '@/lib/constants/categories';

export const metadata: Metadata = {
  title: 'Items',
  description: 'Browse all Path of Exile 2 items including weapons, armour, accessories, and more.',
};

export default function ItemsPage() {
  return (
    <div className="flex">
      <Sidebar className="hidden lg:block" />
      <div className="flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight">Items Database</h1>
            <p className="mt-2 text-muted-foreground">
              Browse all Path of Exile 2 items by category. Click on a category to view all items.
            </p>
          </div>

          <div className="space-y-8">
            {CATEGORY_GROUPS.map((group) => (
              <section key={group.name}>
                <h2 className="mb-4 text-xl font-semibold">{group.name}</h2>
                <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {group.categories.map((category) => {
                    const Icon = category.icon;
                    return (
                      <Link key={category.id} href={`/items/${category.slug}`}>
                        <Card className="h-full transition-all hover:border-primary/50 hover:shadow-md">
                          <CardHeader className="pb-2">
                            <div className="flex items-center gap-3">
                              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                                <Icon className="h-5 w-5 text-primary" />
                              </div>
                              <CardTitle className="text-base">{category.name}</CardTitle>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <CardDescription>{category.description}</CardDescription>
                          </CardContent>
                        </Card>
                      </Link>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
