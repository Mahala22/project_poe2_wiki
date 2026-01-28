'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { CATEGORY_GROUPS, type ItemCategory } from '@/lib/constants/categories';

interface SidebarProps {
  className?: string;
}

interface CategoryGroupProps {
  name: string;
  categories: ItemCategory[];
  isExpanded: boolean;
  onToggle: () => void;
  currentPath: string | null;
}

function CategoryGroup({ name, categories, isExpanded, onToggle, currentPath }: CategoryGroupProps) {
  return (
    <div className="space-y-1">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between rounded-md px-3 py-2 text-sm font-semibold text-foreground hover:bg-accent"
      >
        <span>{name}</span>
        {isExpanded ? (
          <ChevronDown className="h-4 w-4" />
        ) : (
          <ChevronRight className="h-4 w-4" />
        )}
      </button>
      {isExpanded && (
        <div className="ml-2 space-y-1 border-l border-border/50 pl-2">
          {categories.map((category) => {
            const href = `/items/${category.slug}`;
            const isActive = currentPath === href;
            const Icon = category.icon;

            return (
              <Link
                key={category.id}
                href={href}
                className={cn(
                  'flex items-center gap-2 rounded-md px-3 py-1.5 text-sm transition-colors',
                  isActive
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                )}
              >
                <Icon className="h-4 w-4" />
                {category.name}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname();
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(
    new Set(['Weapons', 'Armour'])
  );

  const toggleGroup = (groupName: string) => {
    setExpandedGroups((prev) => {
      const next = new Set(prev);
      if (next.has(groupName)) {
        next.delete(groupName);
      } else {
        next.add(groupName);
      }
      return next;
    });
  };

  return (
    <aside
      className={cn(
        'w-64 shrink-0 border-r border-border/40 bg-card/50',
        className
      )}
    >
      <div className="sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto p-4">
        <nav className="space-y-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Item Categories
          </div>

          {CATEGORY_GROUPS.map((group) => (
            <CategoryGroup
              key={group.name}
              name={group.name}
              categories={group.categories}
              isExpanded={expandedGroups.has(group.name)}
              onToggle={() => toggleGroup(group.name)}
              currentPath={pathname}
            />
          ))}

          <div className="border-t border-border/40 pt-4">
            <Link
              href="/mods"
              className={cn(
                'flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                pathname === '/mods'
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted-foreground hover:bg-accent hover:text-foreground'
              )}
            >
              Modifiers Database
            </Link>
          </div>
        </nav>
      </div>
    </aside>
  );
}
