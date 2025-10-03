# Recipe App Design Guidelines

## Design Approach: Reference-Based

**Primary Inspiration:** Tasty, AllRecipes, and Bon Appétit - modern recipe platforms that prioritize visual appeal and scannable content.

**Core Principle:** Let food imagery shine while maintaining information clarity. Every recipe should be immediately appetizing and actionable.

## Color Palette

**Light Mode:**
- Background: 0 0% 98% (warm off-white)
- Surface: 0 0% 100% (pure white cards)
- Primary: 24 100% 50% (vibrant orange - appetite stimulating)
- Text Primary: 0 0% 15%
- Text Secondary: 0 0% 45%
- Border: 0 0% 90%

**Dark Mode:**
- Background: 0 0% 8%
- Surface: 0 0% 12% (elevated cards)
- Primary: 24 90% 55%
- Text Primary: 0 0% 95%
- Text Secondary: 0 0% 65%
- Border: 0 0% 20%

## Typography

**Fonts (via Google Fonts):**
- Headings: 'Playfair Display' (serif, elegant food presentation)
- Body: 'Inter' (clean, highly readable)

**Scale:**
- Recipe Titles: text-2xl md:text-3xl font-semibold
- Section Headers: text-lg font-semibold
- Body Text: text-base
- Meta Info (cook time, servings): text-sm text-secondary

## Layout System

**Spacing:** Tailwind units of 2, 4, 6, 8, and 12 for consistent rhythm
- Card padding: p-6
- Section spacing: space-y-6
- Grid gaps: gap-6 md:gap-8

**Container Strategy:**
- Max width: max-w-7xl mx-auto
- Browse view: Grid layout (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Detail view: Single column max-w-4xl for optimal reading

## Component Library

### Recipe Cards (Browse View)
- Aspect ratio 4:3 food images with rounded-xl
- Overlay gradient on hover showing quick stats (time, difficulty)
- Title below image with truncation
- Meta badges (prep time, servings) with icons
- Subtle shadow for depth: shadow-sm hover:shadow-md transition

### Recipe Detail Layout
- Hero image: Full-width, max-h-96 object-cover
- Two-column split (lg: grid-cols-3):
  - Left column (col-span-2): Steps with numbered list
  - Right sidebar (col-span-1): Ingredients in card, sticky positioned
- Mobile: Stack ingredients above steps

### Search & Filter Bar
- Sticky top bar with backdrop-blur-md
- Search input with icon prefix
- Filter chips for cuisine types, dietary restrictions
- Results count display

### Navigation
- Simple header: Logo left, search center, no clutter
- Breadcrumb for detail view (Home > Italian > Pasta Carbonara)

### Ingredient Lists
- Checkboxes for marking off items (interactive cooking feature)
- Quantity and unit clearly separated from ingredient name
- Grouped by recipe sections (sauce, pasta, garnish)

### Step Instructions
- Large numbered circles (w-10 h-10) with primary background
- Clear paragraph spacing between steps
- Optional timer buttons for time-sensitive steps

## Images

**Hero Section:** No traditional hero - jump straight to recipe grid for immediate value

**Recipe Images:**
- High-quality food photography for each recipe
- Consistent styling: well-lit, appetizing, overhead or 45-degree angle shots
- Each recipe card: 400x300px minimum resolution
- Detail view: 1200x800px hero image
- Alt text: "[Recipe name] - finished dish"

**Image Treatment:**
- Slight rounded corners (rounded-xl) for warmth
- No filters - preserve food's natural colors
- Subtle vignette on card hover for depth

## Interaction Patterns

**Browse Experience:**
- Infinite scroll with 20 recipes per load
- Skeleton loaders matching card layout
- Filter results update without page reload
- Click anywhere on card to navigate

**Detail View:**
- Smooth scroll to steps from ingredients
- Print-friendly layout (hidden UI elements)
- Share button with common social platforms

## Accessibility

- Ingredient checkboxes: Large click targets (min 44x44px)
- Timer buttons: Clear labels and keyboard accessible
- Food images: Descriptive alt text
- High contrast mode maintains 4.5:1 text ratio
- Dark mode: Consistent across all inputs and surfaces

## Performance Considerations

- Lazy load recipe images below fold
- Optimize food photos (WebP format, 80% quality)
- Use Heroicons for all UI icons (CDN link)
- Minimize animations - only subtle hover transitions

## Distinctive Elements

- **Recipe Difficulty Badge:** Color-coded pill (green/yellow/red) with icon
- **Cooking Time Visualization:** Clock icon with human-readable format
- **Ingredient Scaler:** Interactive serving size adjuster that recalculates quantities
- **Quick Stats Bar:** Prep time | Cook time | Total time | Servings in compact row

This design prioritizes immediate visual appeal through beautiful food imagery while ensuring recipes are scannable, actionable, and distraction-free.