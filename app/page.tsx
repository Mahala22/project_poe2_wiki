import Link from 'next/link';
import {
  Sword,
  Shield,
  Gem,
  Sparkles,
  Database,
  ArrowRight,
  Zap,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { WIKI_BASE_URL } from '@/lib/constants/wiki';

const features = [
  {
    name: 'Items Database',
    description: 'Browse all weapons, armour, and accessories with detailed stats.',
    href: '/items',
    icon: Sword,
  },
  {
    name: 'Modifiers',
    description: 'Explore all item modifiers, prefixes, suffixes, and their values.',
    href: '/mods',
    icon: Zap,
  },
  {
    name: 'Skill Gems',
    description: 'View all active and support skill gems with their effects.',
    href: '/gems',
    icon: Gem,
  },
];

const quickLinks = [
  { name: 'Claws', href: '/items/claws', icon: Sword },
  { name: 'Daggers', href: '/items/daggers', icon: Sword },
  { name: 'Bows', href: '/items/bows', icon: Sword },
  { name: 'Body Armours', href: '/items/body-armours', icon: Shield },
  { name: 'Helmets', href: '/items/helmets', icon: Shield },
  { name: 'Rings', href: '/items/rings', icon: Sparkles },
  { name: 'Amulets', href: '/items/amulets', icon: Sparkles },
  { name: 'Quarterstaves', href: '/items/quarterstaves', icon: Sword },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative border-b border-border/40 bg-gradient-to-b from-background to-muted/20">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center">
              <Database className="h-16 w-16 text-primary" />
            </div>
            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              <span className="text-primary">PoE2</span> Database
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Comprehensive Path of Exile 2 database with items, modifiers, skill gems,
              and crafting information. Powered by the community wiki.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button asChild size="lg">
                <Link href="/items">
                  Browse Items
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/mods">View Modifiers</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-b border-border/40 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Explore the Database
            </h2>
            <p className="mt-2 text-muted-foreground">
              Everything you need to know about Path of Exile 2 items and mechanics.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Link key={feature.name} href={feature.href}>
                  <Card className="h-full transition-all hover:border-primary/50 hover:shadow-lg">
                    <CardHeader>
                      <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                          <Icon className="h-6 w-6 text-primary" />
                        </div>
                        <CardTitle>{feature.name}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base">
                        {feature.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick Links Section */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold tracking-tight">Popular Categories</h2>
            <Button variant="ghost" asChild>
              <Link href="/items">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8">
            {quickLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link key={link.name} href={link.href}>
                  <Card className="transition-all hover:border-primary/50 hover:bg-muted/50">
                    <CardContent className="flex flex-col items-center gap-2 p-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-md bg-muted">
                        <Icon className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <span className="text-sm font-medium">{link.name}</span>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="border-t border-border/40 bg-muted/30 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-4 text-center">
            <Badge variant="outline" className="text-sm">
              Community Project
            </Badge>
            <p className="max-w-2xl text-sm text-muted-foreground">
              This database is powered by data from the{' '}
              <a
                href={WIKI_BASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                PoE2 Community Wiki
              </a>
              . All game content and materials are trademarks of Grinding Gear Games.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
