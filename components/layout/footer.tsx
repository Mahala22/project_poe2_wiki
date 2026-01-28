import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import { WIKI_BASE_URL } from '@/lib/constants/wiki';

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-background">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="text-sm text-muted-foreground">
            Data sourced from{' '}
            <Link
              href={WIKI_BASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-primary hover:underline"
            >
              PoE2 Wiki
              <ExternalLink className="h-3 w-3" />
            </Link>
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>Path of Exile 2 is a trademark of Grinding Gear Games</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
