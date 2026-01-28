import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { type Mod, getGenerationTypeName } from '@/lib/api/mods';

interface ModListProps {
  mods: Mod[];
  className?: string;
}

interface ModItemProps {
  mod: Mod;
}

function getGenerationTypeColor(type: number | undefined): string {
  switch (type) {
    case 1: // Prefix
      return 'text-blue-400 border-blue-400/50';
    case 2: // Suffix
      return 'text-green-400 border-green-400/50';
    case 3: // Unique
      return 'text-orange-400 border-orange-400/50';
    case 4: // Implicit
      return 'text-cyan-400 border-cyan-400/50';
    case 5: // Corrupted
      return 'text-red-400 border-red-400/50';
    default:
      return 'text-zinc-400 border-zinc-400/50';
  }
}

function ModItem({ mod }: ModItemProps) {
  const genTypeName = getGenerationTypeName(mod.generation_type);

  return (
    <Card>
      <CardContent className="p-4">
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              {mod.stat_text && (
                <p className="text-sm font-medium">{mod.stat_text}</p>
              )}
              {mod.id && (
                <p className="font-mono text-xs text-muted-foreground">{mod.id}</p>
              )}
            </div>
            <div className="flex flex-shrink-0 flex-col items-end gap-1">
              {mod.generation_type !== undefined && (
                <Badge
                  variant="outline"
                  className={cn('text-xs', getGenerationTypeColor(mod.generation_type))}
                >
                  {genTypeName}
                </Badge>
              )}
              {mod.required_level !== undefined && mod.required_level > 0 && (
                <Badge variant="outline" className="text-xs">
                  iLvl {mod.required_level}
                </Badge>
              )}
            </div>
          </div>

          {mod.tags && (
            <div className="flex flex-wrap gap-1">
              {mod.tags.split(',').slice(0, 5).map((tag) => (
                <Badge
                  key={tag.trim()}
                  variant="secondary"
                  className="text-xs"
                >
                  {tag.trim()}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export function ModList({ mods, className }: ModListProps) {
  if (mods.length === 0) {
    return (
      <div className="flex min-h-[200px] items-center justify-center rounded-lg border border-dashed">
        <p className="text-muted-foreground">No modifiers found</p>
      </div>
    );
  }

  return (
    <div className={cn('space-y-2', className)}>
      {mods.map((mod) => (
        <ModItem key={mod.id} mod={mod} />
      ))}
    </div>
  );
}

export function ModListCompact({ mods, className }: ModListProps) {
  if (mods.length === 0) {
    return (
      <div className="flex min-h-[100px] items-center justify-center rounded-lg border border-dashed">
        <p className="text-sm text-muted-foreground">No modifiers found</p>
      </div>
    );
  }

  return (
    <div className={cn('space-y-1', className)}>
      {mods.map((mod) => (
        <div
          key={mod.id}
          className="flex items-center justify-between rounded-md border bg-card px-3 py-2 text-sm"
        >
          <span>{mod.stat_text || mod.id}</span>
          <div className="flex items-center gap-2">
            {mod.generation_type !== undefined && (
              <span className={cn('text-xs', getGenerationTypeColor(mod.generation_type))}>
                {getGenerationTypeName(mod.generation_type)}
              </span>
            )}
            {mod.required_level !== undefined && mod.required_level > 0 && (
              <span className="text-xs text-muted-foreground">
                iLvl {mod.required_level}
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
