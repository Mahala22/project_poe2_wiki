# PoE2 Wiki Community Website - Project Plan

## Overview
Create a fast, modern PoE2 database website similar to **poe2db.tw** - featuring comprehensive item data with detailed stats, modifiers, and crafting information.

**Design Reference:** [poe2db.tw](https://poe2db.tw/us/) - Dark theme, database-focused, high information density

**Priority:** Items Database with detailed information (base items, unique items, modifiers, crafting data)

---

## Current Project Setup

**Existing Stack:**
- Next.js 16.1.4 with React 19 (App Router)
- shadcn/ui (radix-vega style, zinc + emerald theme)
- Tailwind CSS 4
- TypeScript
- Lucide icons

**Existing Components:** button, badge, card, input, dropdown-menu, label, separator, select, alert-dialog, combobox

---

## PoE2 Wiki Cargo API Reference

**Base Endpoint:** `https://www.poe2wiki.net/w/api.php`

**Key Parameters:**
| Parameter | Description |
|-----------|-------------|
| `action=cargoquery` | Perform database queries |
| `tables` | Cargo table(s) to query |
| `fields` | Fields to retrieve |
| `where` | SQL-like WHERE conditions |
| `join_on` | JOIN conditions for multiple tables |
| `order_by` | ORDER BY clause |
| `limit` | Results limit (1-500, default 50) |
| `offset` | Pagination offset |
| `format=json` | Response format |

**Relevant Tables for Items:**
| Table | Rows | Description |
|-------|------|-------------|
| `items` | 3,195 | All game items |
| `item_stats` | 2,689 | Item statistics |
| `item_mods` | 2,563 | Item modifiers |
| `weapons` | 369 | Weapon-specific data |
| `armours` | 713 | Armour-specific data |
| `skill_gems` | 920 | Skill gem data |
| `mods` | 14,838 | Modifier definitions |

---

## Implementation Plan

### Phase 1: API Layer & Types
**Files to create:**

1. **`lib/api/cargo.ts`** - Cargo API client
   - Generic `cargoQuery<T>()` function
   - URL builder with proper encoding
   - Error handling and rate limiting
   - Response type parsing

2. **`lib/api/items.ts`** - Items-specific API functions
   - `getItems(filters)` - Fetch filtered items list
   - `getItemByName(name)` - Single item with full details
   - `getItemCategories()` - Item classes for filters
   - `searchItems(query)` - Search by name

3. **`lib/types/items.ts`** - TypeScript interfaces
   ```typescript
   interface Item {
     name: string;
     class_id: string;
     rarity_id: string;
     inventory_icon?: string;
     required_level?: number;
     // ... more fields
   }
   ```

### Phase 2: Layout & Navigation
**Files to create/modify:**

1. **`components/layout/header.tsx`** - Site header
   - Logo/site name
   - Navigation links (Items, Skills, Classes)
   - Global search input
   - Theme toggle (dark/light)

2. **`components/layout/footer.tsx`** - Site footer
   - Links to source wiki
   - Credits

3. **`app/layout.tsx`** - Update with header/footer
   - Add ThemeProvider for dark mode
   - Set proper metadata

### Phase 3: Category Pages (poe2db Style)
**Files to create:**

1. **`app/items/page.tsx`** - Items hub page
   - Overview of all item categories
   - Quick links to weapon types, armour, jewelry, etc.
   - Featured/popular items

2. **`app/items/[category]/page.tsx`** - Category listing (e.g., /items/claws)
   - Grid of base items in category with images
   - Stats table: damage, crit, APS, range, requirements
   - Sorted by level requirement (progressive tiers)
   - Links to unique variants

3. **`app/items/[category]/[item]/page.tsx`** - Individual item detail
   - Full item stats and base info
   - Available modifiers for item type
   - Crafting section (if applicable)

4. **`components/items/item-stats-table.tsx`** - Stats display table
   - Physical damage range
   - Critical strike chance
   - Attack/cast speed
   - Level/attribute requirements
   - Special implicit mods

5. **`components/items/item-grid.tsx`** - poe2db-style item grid
   - Item icon prominently displayed
   - Key stats below each icon
   - Hover for quick preview
   - Dark card styling

6. **`components/items/category-nav.tsx`** - Category navigation
   - Sidebar or top nav with all item types
   - Weapons: Claws, Daggers, Swords, Axes, Maces, Bows, etc.
   - Armour: Helmets, Body, Gloves, Boots, Shields
   - Accessories: Rings, Amulets, Belts
   - Gems, Flasks, Currency

### Phase 4: Modifiers & Crafting Section
**Files to create:**

1. **`app/mods/page.tsx`** - Modifiers database
   - All available mods with spawn weights
   - Filter by mod type, tags, item class

2. **`components/items/mod-list.tsx`** - Mod display component
   - Mod name, tier, values
   - Spawn weight info
   - Required item level

3. **`components/items/crafting-calc.tsx`** - Crafting calculator (future)
   - Select item base
   - See available mods
   - Calculate probabilities

### Phase 5: Polish & UX
**Enhancements:**

1. **Loading states** - Skeleton components
2. **Error boundaries** - Graceful error handling
3. **URL state** - Sync filters with URL params
4. **Pagination** - Load more / infinite scroll
5. **Favorites** - Local storage for bookmarks
6. **Mobile optimization** - Responsive design

---

## Project Structure (poe2db Style)
```
project_poe2_wiki/
├── app/
│   ├── layout.tsx              # Root layout (dark theme default)
│   ├── page.tsx                # Home - category overview like poe2db
│   ├── items/
│   │   ├── page.tsx            # Items hub with all categories
│   │   └── [category]/
│   │       ├── page.tsx        # Category listing (e.g., claws, daggers)
│   │       └── [item]/
│   │           └── page.tsx    # Individual item detail
│   ├── mods/
│   │   └── page.tsx            # Modifiers database
│   ├── gems/
│   │   └── page.tsx            # Skill gems database
│   └── globals.css             # Dark theme styling
├── components/
│   ├── ui/                     # (existing shadcn components)
│   ├── layout/
│   │   ├── header.tsx          # Site header with mega-menu nav
│   │   ├── sidebar.tsx         # Category sidebar navigation
│   │   └── footer.tsx
│   └── items/
│       ├── item-grid.tsx       # Grid of items with icons
│       ├── item-stats-table.tsx # Stats table (damage, crit, APS)
│       ├── item-card.tsx       # Individual item card
│       ├── category-nav.tsx    # Category navigation
│       ├── mod-list.tsx        # Modifier display
│       └── requirement-badge.tsx # Level/stat requirements
├── lib/
│   ├── utils.ts                # (existing)
│   ├── api/
│   │   ├── cargo.ts            # Base Cargo API client
│   │   ├── items.ts            # Items API functions
│   │   ├── mods.ts             # Modifiers API
│   │   └── gems.ts             # Gems API
│   ├── types/
│   │   ├── items.ts            # Item type definitions
│   │   ├── mods.ts             # Modifier types
│   │   └── cargo.ts            # API response types
│   └── constants/
│       └── categories.ts       # Item category definitions
└── public/
    └── images/                 # Static assets, icons
```

---

## Design System (poe2db-inspired)

### Dark Theme (Default)
- **Background:** Deep dark (#0d1117 or similar)
- **Cards:** Slightly lighter dark (#161b22)
- **Text:** Light gray (#c9d1d9) with white highlights
- **Accent:** Your emerald green for interactive elements
- **Borders:** Subtle dark borders (#30363d)

### Typography
- **Headers:** Bold, clear hierarchy
- **Stats:** Monospace for numbers/values
- **Item names:** Colored by rarity (Normal/white, Magic/blue, Rare/yellow, Unique/orange)

### Layout Principles
- **High information density** - Show more data per screen
- **Icon-forward** - Item images prominently displayed
- **Progressive disclosure** - Overview → Category → Detail
- **Consistent navigation** - Sidebar always visible

---

## Dependencies to Add
```bash
pnpm add @tanstack/react-query    # Data fetching/caching
pnpm add fuse.js                  # Fuzzy search
pnpm add next-themes              # Dark mode support
pnpm add nuqs                     # URL state management
```

---

## Verification Plan

1. **API Integration Test**
   - Run dev server: `pnpm dev`
   - Open browser DevTools Network tab
   - Navigate to `/items/claws` - verify API calls succeed
   - Check console for any CORS or fetch errors

2. **Data Display Test**
   - Verify item icons load (may need to proxy wiki images)
   - Verify stats display correctly (damage, crit, APS)
   - Verify level requirements show properly
   - Check unique items have correct orange styling

3. **Navigation Test**
   - Home → Items → Category → Item detail flow
   - Sidebar category links work
   - Breadcrumb navigation (if added)
   - Back button works correctly

4. **Visual Comparison**
   - Compare layout density to poe2db
   - Verify dark theme looks correct
   - Check text readability
   - Verify emerald accent color usage

5. **Performance Test**
   - Initial page load under 3 seconds
   - API responses cached properly
   - No layout shifts during loading

---

## Sources
- [PoE Wiki Data Query API](https://www.poewiki.net/wiki/Path_of_Exile_Wiki:Data_query_API)
- [PoE2 Wiki](https://www.poe2wiki.net/wiki/Path_of_Exile_2_Wiki)
- [PoE2 Wiki Cargo Tables](https://www.poe2wiki.net/wiki/Special:CargoTables)
- [MediaWiki Cargo Extension](https://www.mediawiki.org/wiki/Extension:Cargo)
