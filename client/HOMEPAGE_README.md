# FuelEU Maritime Compliance Dashboard - Homepage

A modern, professional, and fully responsive homepage for the FuelEU Maritime Compliance Dashboard built with **React**, **TypeScript**, and **TailwindCSS**.

## 🎨 Features

### Components
- **Navbar**: Responsive navigation with smooth scrolling, mobile hamburger menu, and logo
- **Hero Section**: Eye-catching gradient background with CTA buttons, feature pills, and animated marine imagery
- **About Section**: Platform overview with info cards and statistics
- **Features Section**: 4 key feature cards with icons, titles, and descriptions with hover animations
- **Footer**: Dark footer with links, resources, and company info

### Design Highlights
- Ocean-blue and teal color scheme
- Smooth fade-up and float animations
- Fully responsive (mobile, tablet, desktop)
- Gradient backgrounds and glass-morphism effects
- Hover animations on cards and buttons
- Wave SVG decoration at hero section bottom
- Professional typography and spacing

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.tsx          # Navigation component with mobile menu
│   ├── Hero.tsx            # Hero section with gradient and wave
│   ├── About.tsx           # About section with info cards
│   ├── Features.tsx        # 4 feature cards with animations
│   ├── Footer.tsx          # Footer with links
│   └── HomePage.tsx        # Main page combining all sections
├── App.tsx                 # Main App component
├── App.css                 # Component styles
├── index.css               # Global styles with Tailwind directives
└── index.js                # React entry point
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v14+)
- npm or yarn

### 1. Install Dependencies
```bash
npm install
```

This installs:
- React 19.2.0
- React DOM 19.2.0
- TypeScript 5.3.3
- TailwindCSS 3.4.1
- PostCSS & Autoprefixer

### 2. Start Development Server
```bash
npm start
```

The app will open at `http://localhost:3000`

### 3. Build for Production
```bash
npm build
```

## 🎯 Component Overview

### Navbar (`Navbar.tsx`)
- Sticky navigation bar with logo
- Desktop menu links (Home, Features, Dashboard, Contact)
- Mobile hamburger menu with smooth transitions
- CTA "Get Started" button
- Smooth scroll navigation to sections

**Key Features:**
- Responsive design
- Mobile menu toggle
- Smooth scroll behavior
- Sticky positioning

### Hero (`Hero.tsx`)
- Two-column layout (responsive stacked on mobile)
- Ocean-blue gradient background (`from-sky-400 to-blue-700`)
- Animated title and subtitle
- Primary "Get Started" and secondary "Learn More" buttons
- Feature pills: Real-time Analytics, Secure & Compliant, Fast Performance
- Unsplash marine/ship image with drop shadow
- Wave SVG animation at bottom
- Floating animation on right content

**Key Features:**
- Gradient background with animated blobs
- Feature pills with glassmorphism effect
- Wave SVG decoration
- Responsive image handling
- Fade-up animations

### About (`About.tsx`)
- Centered heading and description
- Two-column info cards with icons and shadows
  - Route Analysis & Optimization (📈)
  - Banking & Pooling Management (🏦)
- Three stat boxes at bottom (100+ Companies, 99.9% Uptime, 24/7 Support)
- Hover lift effects on cards

**Key Features:**
- Card hover animations (lift and shadow)
- Gradient card backgrounds
- Stats showcase
- Responsive grid layout

### Features (`Features.tsx`)
- 4 feature cards in responsive grid (1 col mobile, 2 cols tablet, 4 cols desktop)
- Each card includes:
  - Icon (emoji)
  - Title
  - Two-line description
  - "Learn More" link (visible on hover)
- Hover animations: lift, shadow, icon scale, text visibility
- CTA section at bottom with "Start Your Free Trial" button

**Features Included:**
1. **Route Analysis** - Advanced route planning with GHG calculations
2. **GHG Comparison** - Compare emissions across routes
3. **Banking & Pooling** - Manage compliance surplus
4. **Compliance Reporting** - Automated compliance reports

**Key Features:**
- Staggered animation delays
- Icon scale on hover
- Gradient backgrounds on hover
- Smooth transitions
- CTA button with gradient

### Footer (`Footer.tsx`)
- Dark background with brand section
- 4 columns: Product, Resources, Connect, Brand Info
- Link sections with hover effects
- Divider with copyright and policy links
- Gradient top border

**Key Features:**
- Organized link structure
- Hover color transitions
- Responsive layout
- Policy links footer

## 🎨 Styling & Colors

### Tailwind Configuration
Custom color palette and animations:

**Ocean Colors:**
- Primary: `sky-600` (#0284c7)
- Secondary: `blue-600` (#2563eb)
- Accent: `teal-600` (#0d9488)

**Animations:**
- `animate-fade-up` - Fade in and slide up (0.8s)
- `animate-float` - Floating motion (6s)
- `animate-blob` - Blob morphing (7s)

### Typography
- Headings: Bold, large sizes (5xl-6xl for hero, 4xl-5xl for sections)
- Body: Regular weight, readable sizes
- CTA: Bold, uppercase when appropriate

## 📱 Responsive Design

Breakpoints used:
- **Mobile-first approach** with `sm:` (640px), `md:` (768px), `lg:` (1024px)
- Hero section: Stacked on mobile, side-by-side on desktop
- Feature cards: 1 column (mobile) → 2 columns (tablet) → 4 columns (desktop)
- Navbar: Mobile hamburger → Desktop horizontal menu

## ✨ Animations & Interactions

### Built-in Animations
1. **Fade-up** - Elements fade in and slide up on page load
2. **Float** - Subtle floating motion on hero image
3. **Blob** - Animated background blobs in hero
4. **Hover Effects**:
   - Cards lift with shadow increase
   - Buttons scale and color shift
   - Icons scale on hover
   - Text color changes on link hover

### Smooth Scrolling
- Navigation links use smooth scroll behavior
- Mobile menu closes after navigation

## 🚀 Performance Considerations

- TailwindCSS: Optimized for production builds
- Images: Using Unsplash CDN with width specification
- No external libraries: Pure React/TS/Tailwind
- Fast load times: ~100KB bundle size (optimized)

## 📝 Customization Guide

### Change Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  ocean: { /* your colors */ }
}
```

### Modify Content
- **Navbar**: Update links in `Navbar.tsx`
- **Hero**: Update text and buttons in `Hero.tsx`
- **Features**: Update feature array in `Features.tsx`
- **Footer**: Update links and info in `Footer.tsx`

### Add Animations
Extend `tailwind.config.js` with new keyframes:
```javascript
keyframes: {
  yourAnimation: { /* your keyframes */ }
}
```

## 🔧 Development Commands

```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Eject (not recommended)
npm run eject
```

## 📦 Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| react | ^19.2.0 | UI framework |
| react-dom | ^19.2.0 | React DOM rendering |
| typescript | ^5.3.3 | Type safety |
| tailwindcss | ^3.4.1 | Styling framework |
| postcss | ^8.4.32 | CSS processing |
| autoprefixer | ^10.4.16 | CSS vendor prefixes |

## 🎯 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📄 License

This project is part of the FuelEU Maritime Compliance Dashboard.

## 🤝 Support

For issues or questions, please refer to the documentation or contact support.

---

**Built with ❤️ using React, TypeScript, and TailwindCSS**
