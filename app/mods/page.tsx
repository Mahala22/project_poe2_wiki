import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Sidebar } from '@/components/layout/sidebar';
import { ModList } from '@/components/items/mod-list';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getMods, getModDomains, getModGenerationTypes, getModsByGenerationType, GENERATION_TYPE, getGenerationTypeName, type Mod } from '@/lib/api/mods';

export const metadata: Metadata = {
  title: 'Modifiers',
  description: 'Browse all Path of Exile 2 item modifiers. View prefixes, suffixes, and their stats.',
};

async function ModsContent() {
  let allMods: Mod[] = [];
  let domains: Array<{ domain: string; count: string }> = [];
  let generationTypes: Array<{ generation_type: number; count: string }> = [];

  try {
    const [modsResults, domainResults, genTypeResults] = await Promise.all([
      getMods({}, 200), // Get all mods without filtering
      getModDomains(),
      getModGenerationTypes(),
    ]);

    allMods = modsResults;
    domains = domainResults;
    generationTypes = genTypeResults;
  } catch (error) {
    console.error('Failed to fetch mods:', error);
  }

  // Group mods by generation type
  const modsByGenType = new Map<number, Mod[]>();
  allMods.forEach(mod => {
    const genType = mod.generation_type ?? -1;
    if (!modsByGenType.has(genType)) {
      modsByGenType.set(genType, []);
    }
    modsByGenType.get(genType)!.push(mod);
  });

  // Get the top generation types for tabs
  const topGenTypes = generationTypes.slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Modifiers Database</h1>
        <p className="mt-2 text-muted-foreground">
          Browse all item modifiers in Path of Exile 2. View modifiers organized by type and domain.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Badge variant="outline">{allMods.length}+ Mods Loaded</Badge>
          {topGenTypes.slice(0, 4).map(gt => (
            <Badge
              key={gt.generation_type}
              variant="outline"
              className="text-primary border-primary/50"
            >
              {getGenerationTypeName(gt.generation_type)}: {gt.count}
            </Badge>
          ))}
        </div>
      </div>

      {/* Domains Overview */}
      {domains.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Mod Domains</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {domains.slice(0, 12).map((domain) => (
                <Badge key={domain.domain} variant="secondary">
                  {domain.domain || 'Unknown'}: {domain.count}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Generation Types Overview */}
      {generationTypes.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Generation Types</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {generationTypes.map((gt) => (
                <Badge key={gt.generation_type} variant="secondary">
                  {getGenerationTypeName(gt.generation_type)}: {gt.count}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Mods Tabs by Generation Type */}
      <Tabs defaultValue="all" className="space-y-4">
        <TabsList className="flex-wrap">
          <TabsTrigger value="all">
            All ({allMods.length})
          </TabsTrigger>
          {topGenTypes.map(gt => (
            <TabsTrigger key={gt.generation_type} value={String(gt.generation_type)}>
              {getGenerationTypeName(gt.generation_type)} ({gt.count})
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="all">
          <ModList mods={allMods} />
        </TabsContent>

        {topGenTypes.map(gt => (
          <TabsContent key={gt.generation_type} value={String(gt.generation_type)}>
            <ModList mods={modsByGenType.get(gt.generation_type) || []} />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Skeleton className="h-9 w-64" />
        <Skeleton className="h-5 w-96" />
        <div className="flex gap-2 pt-2">
          <Skeleton className="h-5 w-24 rounded-full" />
          <Skeleton className="h-5 w-24 rounded-full" />
          <Skeleton className="h-5 w-24 rounded-full" />
        </div>
      </div>
      <Card>
        <CardHeader>
          <Skeleton className="h-5 w-24" />
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-5 w-20 rounded-full" />
            ))}
          </div>
        </CardContent>
      </Card>
      <Skeleton className="h-10 w-72" />
      <div className="space-y-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-24 w-full rounded-lg" />
        ))}
      </div>
    </div>
  );
}

export default function ModsPage() {
  return (
    <div className="flex">
      <Sidebar className="hidden lg:block" />
      <div className="flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <Suspense fallback={<LoadingSkeleton />}>
            <ModsContent />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
