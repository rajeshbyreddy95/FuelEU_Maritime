# 📝 FuelEU Maritime Homepage - Code Reference

Complete documentation of all components created.

---

## 🏗️ Architecture Overview

```
HomePage.tsx (Main Container)
├── Navbar.tsx (Navigation)
├── Hero.tsx (Hero Section)
├── About.tsx (About Section)
├── Features.tsx (Features Section)
└── Footer.tsx (Footer Section)
```

---

## 📄 Component Details

### 1. Navbar.tsx

**Purpose:** Responsive navigation with sticky positioning and mobile menu

**Key Features:**
- Sticky positioning (`top-0 z-50`)
- Mobile hamburger menu toggle
- Smooth scroll navigation to sections
- Responsive layout (hidden on mobile, visible on desktop)
- Smooth transitions on hover

**Props:** None (interface is empty)

**State:**
- `isMenuOpen` - Boolean to track mobile menu state

**Key Methods:**
- `toggleMenu()` - Toggle mobile menu
- `scrollToSection(sectionId)` - Smooth scroll to section

**Styles:**
- Desktop: Horizontal menu with spacing
- Mobile: Vertical dropdown menu on hamburger click
- Hover effects on links (sky-600 color)
- CTA button with sky-600 background

---

### 2. Hero.tsx

**Purpose:** Eye-catching hero section with gradient, CTA, and marine imagery

**Key Features:**
- Ocean-blue gradient background (`from-sky-400 via-sky-500 to-blue-700`)
- Two-column layout (responsive stacked)
- Animated background blobs
- Feature pills with glassmorphism
- "Get Started" and "Learn More" buttons
- Marine/ship image from Unsplash
- Wave SVG decoration at bottom
- Floating animation on right content

**Layout:**
- Left: Text content (animated fade-up)
- Right: Image (animated float)

**Animations:**
- Fade-up on heading and subtitle
- Float on image
- Animated blobs in background
- Scale animation on button hover

**Wave SVG:**
- White wave pattern at bottom
- Connects to white About section
- Responsive viewBox

---

### 3. About.tsx

**Purpose:** Platform overview with info cards and statistics

**Key Features:**
- Centered heading and description
- Two-column info card grid:
  1. Route Analysis & Optimization (emoji: 📈)
  2. Banking & Pooling Management (emoji: 🏦)
- Three stat boxes below
- Hover lift animations on cards
- Gradient backgrounds on cards

**Cards:**
- Sky gradient (`from-sky-50 to-blue-50`)
- Teal gradient (`from-teal-50 to-cyan-50`)
- Hover effects with `transform hover:-translate-y-2`
- Border styling with `border-sky-100` and `border-teal-100`

**Stats:**
- 100+ Maritime Companies
- 99.9% Uptime Guarantee
- 24/7 Expert Support

---

### 4. Features.tsx

**Purpose:** Showcase 4 key platform features with hover animations

**Key Features:**
- 4 feature cards in responsive grid
- Grid breakpoints: 1 col (mobile) → 2 cols (tablet) → 4 cols (desktop)
- Each card has:
  - Large emoji icon
  - Title
  - Two-line description
  - "Learn More" link (hidden by default, visible on hover)
  
**Feature Cards:**
1. Route Analysis - Advanced route planning with GHG calculations
2. GHG Comparison - Compare emissions across different routes
3. Banking & Pooling - Manage compliance surplus
4. Compliance Reporting - Automated compliance reports

**Hover Animations:**
- Card lift: `transform hover:-translate-y-3`
- Shadow increase: `hover:shadow-2xl`
- Icon scale: `transform group-hover:scale-110`
- Background gradient on hover: `hover:bg-gradient-to-br hover:from-sky-50 hover:to-blue-50`
- "Learn More" text fade-in: `opacity-0 group-hover:opacity-100`

**Bottom CTA:**
- "Start Your Free Trial" button
- Gradient background: `from-sky-600 to-blue-600`
- Hover effect with scale

---

### 5. Footer.tsx

**Purpose:** Complete footer with links, resources, and company info

**Key Features:**
- Dark background (`bg-gray-900`)
- 4 column layout:
  1. Brand section with logo and description
  2. Product links (Features, Dashboard, Pricing, Updates)
  3. Resources links (Documentation, Blog, Support, Community)
  4. Connect links (GitHub, Twitter, LinkedIn, Email)
- Copyright and policy links at bottom
- Decorative gradient border at top

**Styling:**
- Dark gray text on dark background
- Hover effects with sky-400 color
- Responsive grid layout
- Smooth transitions on link hover

**Sections:**
- Brand logo with gradient text
- 3 footer columns with links
- Divider with copyright info
- Policy links (Privacy, Terms, Cookies)
- Gradient top border

---

### 6. HomePage.tsx

**Purpose:** Main page combining all sections

**Structure:**
```
div.min-h-screen
├── Navbar
├── Hero
├── About
├── Features
└── Footer
```

**Props:** None

**Styling:**
- `min-h-screen` - Full viewport height
- `bg-white` - White background

---

## 🎨 Tailwind Configuration

### Custom Colors
```javascript
ocean: {
  50: '#f0f9ff',
  100: '#e0f2fe',
  200: '#bae6fd',
  300: '#7dd3fc',
  400: '#38bdf8',
  500: '#0ea5e9',
  600: '#0284c7',
  700: '#0369a1',
  800: '#075985',
  900: '#0c3d66',
}
```

### Custom Animations
```javascript
'fade-up': 'fadeUp 0.8s ease-out forwards'
'float': 'float 6s ease-in-out infinite'
'blob': 'blob 7s infinite'
```

### Keyframes
```javascript
fadeUp: {
  '0%': { opacity: '0', transform: 'translateY(30px)' },
  '100%': { opacity: '1', transform: 'translateY(0)' }
},
float: {
  '0%, 100%': { transform: 'translateY(0px)' },
  '50%': { transform: 'translateY(-20px)' }
},
blob: {
  '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
  '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
  '66%': { transform: 'translate(-20px, 20px) scale(0.9)' }
}
```

---

## 📱 Responsive Breakpoints

| Device | Width | Breakpoint |
|--------|-------|-----------|
| Mobile | <640px | Default (no prefix) |
| Tablet | 640px-1024px | `sm:`, `md:` |
| Desktop | >1024px | `lg:`, `xl:` |

### Layout Changes

**Navbar:**
- Mobile: Hamburger menu (visible)
- Desktop: Horizontal menu, CTA button (visible)

**Hero:**
- Mobile: Single column (text, then image)
- Desktop: Two columns (text left, image right)

**Features:**
- Mobile: 1 column
- Tablet: 2 columns
- Desktop: 4 columns

**About:**
- Mobile: Single column cards
- Desktop: 2 column cards

**Footer:**
- Mobile: Single column (stacked)
- Desktop: 4 columns

---

## 🎯 Common Tailwind Classes Used

### Spacing
- `p-4, p-6, p-8` - Padding
- `px-4, px-6, px-8` - Horizontal padding
- `py-16, py-20` - Vertical padding
- `mb-4, mb-6, mb-16` - Bottom margin
- `gap-4, gap-6, gap-8, gap-12` - Grid gaps

### Typography
- `text-sm, text-base, text-xl, text-2xl, text-3xl, text-4xl, text-5xl, text-6xl` - Font sizes
- `font-medium, font-bold` - Font weights
- `leading-relaxed, leading-tight` - Line height

### Colors
- `text-white, text-gray-700, text-gray-900` - Text colors
- `bg-white, bg-gray-50, bg-gray-900` - Background colors
- `hover:text-sky-600, hover:bg-sky-700` - Hover states
- `border-sky-100, border-gray-100` - Border colors

### Positioning
- `sticky, relative, absolute` - Position
- `top-0, left-0, right-0, bottom-0` - Positioning values
- `z-50, z-10` - Z-index

### Sizing
- `w-full, w-screen` - Width
- `h-16, h-screen, h-auto` - Height
- `max-w-7xl` - Max width

### Flexbox/Grid
- `flex, grid` - Display
- `flex-col, flex-row` - Direction
- `justify-between, justify-center` - Justify
- `items-center` - Align items
- `grid-cols-1, grid-cols-2, grid-cols-4` - Grid columns
- `md:grid-cols-2, lg:grid-cols-4` - Responsive columns

### Rounded/Shadows
- `rounded-lg, rounded-xl, rounded-2xl, rounded-full` - Border radius
- `shadow-lg, shadow-xl, shadow-2xl` - Shadows
- `drop-shadow-xl` - Drop shadow

### Transforms
- `transform` - Enable transforms
- `hover:scale-105, hover:-translate-y-2` - Transform effects

### Opacity/Filters
- `opacity-20, opacity-100` - Opacity
- `mix-blend-multiply` - Blend modes
- `filter blur-xl` - Filters
- `backdrop-blur-sm` - Backdrop filters

---

## 🚀 Performance Tips

1. **Image Optimization**
   - Use Unsplash CDN with `w=800` parameter
   - Use `object-cover` for image scaling
   - Apply `drop-shadow-xl` for depth

2. **Animation Performance**
   - Use GPU-accelerated properties (transform, opacity)
   - Avoid animating layout properties
   - Use `forwards` fill-mode for animations

3. **Load Time**
   - TailwindCSS PurgeCSS removes unused styles
   - React 19 with code splitting
   - Minimal JavaScript (no heavy libraries)

---

## 🔧 Extending Components

### Add a New Feature Card
```typescript
// In Features.tsx features array
{
  icon: '🆕',
  title: 'New Feature',
  description: 'Feature description here.',
}
```

### Add a New Navigation Link
```typescript
// In Navbar.tsx, duplicate button block
<button
  onClick={() => scrollToSection('new-section')}
  className="text-gray-700 hover:text-sky-600 transition-colors font-medium"
>
  New Link
</button>
```

### Customize Hero Background
```typescript
// In Hero.tsx, change gradient classes
className="bg-gradient-to-br from-YOUR_COLOR to-YOUR_COLOR"
```

---

## 🎓 Learning Resources

- **TailwindCSS**: https://tailwindcss.com/docs
- **React**: https://react.dev
- **TypeScript**: https://www.typescriptlang.org/docs
- **PostCSS**: https://postcss.org

---

## 📞 Support

For questions about the code structure or customization, refer to the detailed comments in each component file.

---

**Happy Coding! 🚀**
