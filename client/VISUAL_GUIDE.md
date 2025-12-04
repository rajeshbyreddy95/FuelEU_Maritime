# 🎨 FuelEU Maritime Homepage - Visual & Interaction Guide

Complete guide to all visual elements, animations, and user interactions.

---

## 🎯 Visual Design System

### Color Palette

**Primary Colors (Ocean Blue)**
- `sky-400`: #38bdf8 (Light sky)
- `sky-500`: #0ea5e9 (Bright sky)
- `sky-600`: #0284c7 (Ocean primary) ⭐
- `blue-600`: #2563eb (Deep blue)
- `blue-700`: #1d4ed8 (Darker blue)

**Secondary Colors (Teal/Cyan)**
- `teal-50`: #f0fdfa (Very light)
- `teal-600`: #0d9488 (Accent)
- `cyan-50`: #ecf8ff (Very light)
- `cyan-600`: #0891b2 (Accent)

**Neutral Colors**
- White: #ffffff (Backgrounds, text)
- Gray-50: #f9fafb (Light backgrounds)
- Gray-100: #f3f4f6 (Dividers)
- Gray-600: #4b5563 (Secondary text)
- Gray-700: #374151 (Primary text)
- Gray-900: #111827 (Dark text, footer)

---

## 📐 Layout System

### Section Widths
```
Base: full width
Container: max-w-7xl (80rem / 1280px)
Padding: px-4 sm:px-6 lg:px-8
Grid gaps: gap-8, gap-12
```

### Spacing Scale
```
xs: 0.25rem (4px)
sm: 0.5rem (8px)
md: 1rem (16px)
lg: 1.5rem (24px)
xl: 2rem (32px)
2xl: 3rem (48px)
```

---

## 🎬 Animation Timeline

### Page Load Animations

#### Hero Section
- **Fade-up delay**: 0ms
  - Title fades in + slides up
  - Duration: 0.8s ease-out
- **Feature Pills**: Appear with title
- **Image Float**: Starts immediately
  - Floating motion: 6s infinite
- **Background Blobs**: Animated throughout

#### About Section
- **Heading & Description**: 0-800ms (fade-up)
- **Info Cards**: Sequential
  - Card 1: 0ms
  - Card 2: 0ms (parallel)
- **Stat Boxes**: Staggered arrival

#### Features Section
- **Feature Cards**: Staggered by 100ms
  - Card 1: 0ms
  - Card 2: 100ms
  - Card 3: 200ms
  - Card 4: 300ms

### Hover Animations

#### Cards
```
Normal State:
- shadow-lg
- border-sky-100

Hover State (300ms):
- shadow-2xl (stronger shadow)
- transform -translate-y-3 (lift up 12px)
- bg-gradient-to-br from-sky-50 to-blue-50
- border-sky-200
```

#### Buttons
```
Normal State:
- bg-sky-600
- scale-100

Hover State (150ms):
- bg-sky-700 (darker)
- scale-105 (5% larger)
- Smooth transition
```

#### Icons
```
Normal State:
- opacity-100

Hover State (300ms):
- scale-110 (10% larger)
- Smooth transform
```

---

## 🧩 Component Visuals

### Navbar

**Layout:**
```
┌─────────────────────────────────────────────────────┐
│  🌊 FuelEU Marine     [Home] [Features] [Dashboard] [Contact]  [Get Started] │
└─────────────────────────────────────────────────────┘
```

**Mobile:**
```
┌──────────────────────────────┐
│ 🌊 FuelEU Marine      [≡]     │
├──────────────────────────────┤
│ • Home                        │
│ • Features                    │
│ • Dashboard                   │
│ • Contact                     │
│ [Get Started]                 │
└──────────────────────────────┘
```

**Heights:**
- Desktop height: h-16 (64px)
- Padding: px-4 sm:px-6 lg:px-8
- Link spacing: space-x-8

**Colors:**
- Background: white
- Logo gradient: from-sky-500 to-blue-600
- Text hover: sky-600

---

### Hero Section

**Layout:**
```
┌──────────────────────────────────────────────────┐
│ ╔════════════════════╦═════════════════════════╗ │
│ ║ CONTENT (Left)     ║ IMAGE (Right)           ║ │
│ ║                    ║                         ║ │
│ ║ Title              ║ ┌───────────────────┐   ║ │
│ ║ Subtitle           ║ │                   │   ║ │
│ ║ [Btn1] [Btn2]      ║ │    Ship Image      │   ║ │
│ ║ [Pill] [Pill]      ║ │    (Unsplash)      │   ║ │
│ ║                    ║ │                   │   ║ │
│ ║                    ║ └───────────────────┘   ║ │
│ ╚════════════════════╩═════════════════════════╝ │
│ ╔═══════════════════════════════════════════════╗ │
│ ║  ╭─╮ ╭─╮ ╭─╮ (Wave SVG Pattern)            ║ │
│ ╚═══════════════════════════════════════════════╝ │
└──────────────────────────────────────────────────┘
```

**Mobile:**
```
┌──────────────────────┐
│ CONTENT              │
│ Title                │
│ Subtitle             │
│ [Button] [Button]    │
│ [Pill] [Pill] [Pill] │
│                      │
│ IMAGE                │
│ ┌──────────────────┐ │
│ │                  │ │
│ │   Ship Image     │ │
│ │                  │ │
│ └──────────────────┘ │
│                      │
│ WAVE SVG             │
└──────────────────────┘
```

**Colors:**
- Background gradient: from-sky-400 via-sky-500 to-blue-700
- Button primary: white text on sky-600 bg
- Button secondary: white border, white text
- Feature pills: white text on sky-300 with opacity

**Height:** min-h-screen (100vh)

---

### About Section

**Layout:**
```
┌─────────────────────────────────────────────────┐
│ HEADING                                         │
│ Description text...                             │
│                                                 │
│ ┌──────────────────────┬──────────────────────┐ │
│ │ Card 1               │ Card 2               │ │
│ │ 📈                   │ 🏦                   │ │
│ │ Title                │ Title                │ │
│ │ Description...       │ Description...       │ │
│ └──────────────────────┴──────────────────────┘ │
│                                                 │
│ ┌─────────┬─────────┬─────────┐               │
│ │ Stat 1  │ Stat 2  │ Stat 3  │               │
│ └─────────┴─────────┴─────────┘               │
└─────────────────────────────────────────────────┘
```

**Card Styling:**
- Card 1: Sky gradient (from-sky-50 to-blue-50)
- Card 2: Teal gradient (from-teal-50 to-cyan-50)
- Border: 1px with border-sky-100 / border-teal-100
- Rounded: rounded-2xl
- Shadow: shadow-lg → shadow-2xl on hover
- Padding: p-8

**Stats:**
- Spacing: gap-6
- Background: sky-50, teal-50, cyan-50
- Border: subtle colored borders

---

### Features Section

**Layout:**
```
Desktop (4 Columns):
┌────────┬────────┬────────┬────────┐
│ Card   │ Card   │ Card   │ Card   │
│  1     │  2     │  3     │  4     │
└────────┴────────┴────────┴────────┘

Tablet (2 Columns):
┌────────────────┬────────────────┐
│ Card 1         │ Card 2         │
└────────────────┴────────────────┘
┌────────────────┬────────────────┐
│ Card 3         │ Card 4         │
└────────────────┴────────────────┘

Mobile (1 Column):
┌────────────────────────┐
│ Card 1                 │
├────────────────────────┤
│ Card 2                 │
├────────────────────────┤
│ Card 3                 │
├────────────────────────┤
│ Card 4                 │
└────────────────────────┘
```

**Card Content:**
```
┌──────────────────┐
│ 🎯 (Big Icon)    │
│                  │
│ Title (h3)       │
│                  │
│ Description      │
│ (2 lines)        │
│                  │
│ Learn More →     │ (Hidden until hover)
└──────────────────┘
```

**Card Dimensions:**
- Desktop: 25% width (4 cols)
- Tablet: 50% width (2 cols)
- Mobile: 100% width (1 col)
- Gap: gap-8 between cards
- Min height: h-full (expand to container)

**Colors:**
- Background: white → gradient on hover
- Border: border-gray-100 → border-sky-200 on hover
- Icon: Color emoji

---

### Footer

**Layout:**
```
┌────────────────────────────────────────────────┐
│ Brand      Product      Resources    Connect   │
│ Logo       • Feature    • Docs       • GitHub  │
│ Desc       • Dashboard  • Blog       • Twitter │
│            • Pricing    • Support    • LinkedIn│
│            • Updates    • Community  • Email   │
│                                                │
│ ──────────────────────────────────────────── │
│ © 2024 FuelEU Marine                          │
│         Privacy | Terms | Cookies             │
└────────────────────────────────────────────────┘
```

**Colors:**
- Background: bg-gray-900
- Text: text-gray-300
- Links: hover:text-sky-400
- Border top: gradient from-sky-600 to transparent
- Divider: border-gray-700

---

## 🎨 Interactive Elements

### Button States

**Primary Button (.bg-sky-600)**
```
Normal:
  • Background: sky-600
  • Text: white
  • Shadow: shadow-lg

Hover:
  • Background: sky-700 (darker)
  • Transform: scale-105
  • Shadow: shadow-xl (stronger)
  • Transition: 150ms smooth
```

**Secondary Button (Border)**
```
Normal:
  • Border: 2px white
  • Text: white
  • Background: transparent

Hover:
  • Background: white
  • Text: sky-600
  • Transform: scale-105
  • Shadow: shadow-lg
```

### Link Hover Effects
```
Normal: text-gray-400
Hover: text-sky-400 (200ms transition)
```

---

## 📐 Typography Scale

| Element | Font Size | Weight | Color |
|---------|-----------|--------|-------|
| Hero Title | 5xl (48px) / 6xl (60px) | Bold | white |
| Hero Subtitle | xl (20px) / 2xl (24px) | Normal | sky-50 |
| Section H2 | 4xl (36px) / 5xl (48px) | Bold | gray-900 |
| Card Title | xl (20px) | Bold | gray-900 |
| Body Text | base (16px) | Normal | gray-600/700 |
| Small Text | sm (14px) | Normal | gray-400 |
| Caption | xs (12px) | Normal | gray-500 |

---

## 🎬 Animation Reference

### Fade-Up
```css
@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

Duration: 0.8s
Easing: ease-out
Fill-mode: forwards
```

### Float
```css
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}

Duration: 6s
Easing: ease-in-out
Iteration: infinite
```

### Blob
```css
@keyframes blob {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(30px, -50px) scale(1.1); }
  66% { transform: translate(-20px, 20px) scale(0.9); }
}

Duration: 7s
Iteration: infinite
```

---

## 📱 Responsive Behavior

### Navbar
```
Mobile (<640px):  Hamburger menu visible, desktop menu hidden
Tablet (640px):   Start showing desktop menu
Desktop (1024px): Full desktop layout
```

### Hero
```
Mobile:   Single column, image below text
Tablet:   Two columns with smaller spacing
Desktop:  Two columns with max-width container
```

### Features
```
Mobile:   1 column
Tablet:   2 columns
Desktop:  4 columns
```

---

## 🎯 Accessibility

### Color Contrast
- Text on white: WCAG AAA compliant
- Text on colored backgrounds: High contrast maintained
- Button text: Always white or dark for readability

### Focus States
- Links have visible focus indicators
- Buttons respond to keyboard input
- Form inputs have clear focus states

### Navigation
- Logical tab order
- Smooth scroll behavior for section links
- Mobile menu is keyboard accessible

---

## 🚀 Performance Visuals

### Image Optimization
- Source: Unsplash CDN
- Width: 800px (responsive)
- Format: WebP (modern browsers)
- Object-fit: cover (maintains aspect ratio)

### Animation Performance
- GPU acceleration: transform, opacity
- No layout thrashing
- Efficient CSS classes
- No JavaScript animations

---

## 🎓 Design Principles Used

1. **Visual Hierarchy** - Large headings, smaller body text
2. **White Space** - Generous padding and margins
3. **Color Consistency** - Ocean blues throughout
4. **Interactive Feedback** - Hover states on all clickable elements
5. **Responsive First** - Mobile-optimized by default
6. **Accessible** - WCAG compliant colors and contrast
7. **Performance** - Minimal overhead, fast load times

---

**Your homepage is visually stunning and fully interactive! 🎨✨**
