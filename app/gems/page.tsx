import type { Metadata } from 'next';
import { Suspense } from 'react';
import Image from 'next/image';
import { Gem } from 'lucide-react';
import { Sidebar } from '@/components/layout/sidebar';
import { Card, CardContent} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getActiveGems, getSupportGems, type SkillGem } from '@/lib/api/gems';
import { cn } from '@/lib/utils';
import { getWikiImageUrl, getWikiPageUrl } from '@/lib/constants/wiki';

export const metadata: Metadata = {
  title: 'Skill Gems',
  description: 'Browse all Path of Exile 2 skill gems. View active skills and support gems.',
};

function getGemTypeColor(classId: string | undefined): string {
  if (classId === 'Support Skill Gem') {
    return 'text-purple-400 border-purple-400/50';
  }
  return 'text-cyan-400 border-cyan-400/50';
}

function getImageUrl(inventoryIcon: string | undefined): string | null {
  if (!inventoryIcon) return null;
  const cleanName = inventoryIcon.replace(/^File:/, '');
  return getWikiImageUrl(cleanName);
}

interface GemCardProps {
  gem: SkillGem;
}

function GemCard({ gem }: GemCardProps) {
  const imageUrl = getImageUrl(gem.inventory_icon);
  const gemTypeColor = getGemTypeColor(gem.class_id);
  const isSupport = gem.class_id === 'Support Skill Gem';
  const wikiUrl = getWikiPageUrl(gem.name);

  return (
    <a href={wikiUrl} target="_blank" rel="noopener noreferrer">
      <Card className="h-full transition-all hover:border-primary/50 hover:shadow-lg">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            {/* Gem Icon */}
            <div className="relative h-16 w-16 flex-shrink-0 rounded bg-muted">
              {imageUrl ? (
                <Image
                  src={imageUrl}
                  alt={gem.name}
                  fill
                  className="object-contain p-1"
                  unoptimized
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <Gem className="h-8 w-8 text-muted-foreground" />
                </div>
              )}
            </div>

            {/* Gem Info */}
            <div className="min-w-0 flex-1">
              <h3 className={cn('truncate text-sm font-semibold', isSupport ? 'text-purple-400' : 'text-cyan-400')}>
                {gem.name}
              </h3>
              <div className="mt-1 flex flex-wrap gap-1">
                <Badge variant="outline" className={cn('text-xs', gemTypeColor)}>
                  {isSupport ? 'Support' : 'Active'}
                </Badge>
                {gem.required_level !== undefined && gem.required_level > 0 && (
                  <Badge variant="outline" className="text-xs">
                    Lvl {gem.required_level}
                  </Badge>
                )}
              </div>
              {gem.tags && (
                <p className="mt-1 truncate text-xs text-muted-foreground">
                  {gem.tags}
                </p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </a>
  );
}

function GemGrid({ gems }: { gems: SkillGem[] }) {
  if (gems.length === 0) {
    return (
      <div className="flex min-h-[200px] items-center justify-center rounded-lg border border-dashed">
        <p className="text-muted-foreground">No gems found</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {gems.map((gem) => (
        <GemCard key={gem.name} gem={gem} />
      ))}
    </div>
  );
}

async function GemsContent() {
  let activeGems: SkillGem[] = [];
  let supportGems: SkillGem[] = [];

  try {
    const [active, support] = await Promise.all([
      getActiveGems(200),
      getSupportGems(200),
    ]);
    activeGems = active;
    supportGems = support;
  } catch (error) {
    console.error('Failed to fetch gems:', error);
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
          <Gem className="h-7 w-7 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Skill Gems</h1>
          <p className="text-muted-foreground">
            Browse all Path of Exile 2 skill gems including active skills and support gems.
          </p>
          <div className="mt-2 flex gap-2">
            <Badge variant="outline" className="text-cyan-400 border-cyan-400/50">
              {activeGems.length} Active Skills
            </Badge>
            <Badge variant="outline" className="text-purple-400 border-purple-400/50">
              {supportGems.length} Support Gems
            </Badge>
          </div>
        </div>
      </div>

      {/* Gems Tabs */}
      <Tabs defaultValue="active" className="space-y-4">
        <TabsList>
          <TabsTrigger value="active">
            Active Skills ({activeGems.length})
          </TabsTrigger>
          <TabsTrigger value="support">
            Support Gems ({supportGems.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="active">
          <GemGrid gems={activeGems} />
        </TabsContent>

        <TabsContent value="support">
          <GemGrid gems={supportGems} />
        </TabsContent>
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
            <Skeleton className="h-5 w-32 rounded-full" />
            <Skeleton className="h-5 w-32 rounded-full" />
          </div>
        </div>
      </div>
      <Skeleton className="h-10 w-72" />
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <Skeleton key={i} className="h-24 rounded-lg" />
        ))}
      </div>
    </div>
  );
}

export default function GemsPage() {
  return (
    <div className="flex">
      <Sidebar className="hidden lg:block" />
      <div className="flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <Suspense fallback={<LoadingSkeleton />}>
            <GemsContent />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
