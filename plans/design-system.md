# Sombhabona Design System

## Brand Identity

### Logo Usage
- Primary logo: Full color on light backgrounds
- White version for dark backgrounds
- Minimum clear space: Height of the icon on all sides
- Minimum size: 120px width for digital

### Brand Colors

```css
:root {
  /* Primary Palette */
  --primary-900: #1B5E20;  /* Deep Forest - Main brand color */
  --primary-800: #2E7D32;
  --primary-700: #388E3C;
  --primary-600: #43A047;
  --primary-500: #4CAF50;  /* Primary action */
  --primary-400: #66BB6A;
  --primary-300: #81C784;
  --primary-200: #A5D6A7;
  --primary-100: #C8E6C9;
  --primary-50:  #E8F5E9;

  /* Secondary Palette - Warmth/Gold */
  --secondary-900: #FF6F00;
  --secondary-800: #FF8F00;
  --secondary-700: #FFA000;
  --secondary-600: #FFB300;
  --secondary-500: #FFC107;  /* Secondary accent */
  --secondary-400: #FFCA28;
  --secondary-300: #FFD54F;
  --secondary-200: #FFE082;
  --secondary-100: #FFECB3;
  --secondary-50:  #FFF8E1;

  /* Neutral Palette */
  --gray-900: #212121;  /* Primary text */
  --gray-800: #424242;
  --gray-700: #616161;
  --gray-600: #757575;  /* Secondary text */
  --gray-500: #9E9E9E;
  --gray-400: #BDBDBD;
  --gray-300: #E0E0E0;  /* Borders */
  --gray-200: #EEEEEE;
  --gray-100: #F5F5F5;
  --gray-50:  #FAFAFA;  /* Background */

  /* Semantic Colors */
  --success: #4CAF50;
  --warning: #FF9800;
  --error: #F44336;
  --info: #2196F3;
}
```

### Color Usage Guidelines

| Element | Color | Usage |
|---------|-------|-------|
| Primary CTA | `--primary-600` | Donate buttons, main actions |
| Secondary CTA | `--secondary-500` | Volunteer, secondary actions |
| Text Primary | `--gray-900` | Headings, body text |
| Text Secondary | `--gray-600` | Captions, metadata |
| Background | `--gray-50` | Page background |
| Surface | `#FFFFFF` | Cards, modals |
| Borders | `--gray-300` | Input borders, dividers |

---

## Typography

### Font Families

```css
:root {
  --font-heading-en: 'Poppins', sans-serif;
  --font-body-en: 'Inter', sans-serif;
  --font-heading-bn: 'Noto Sans Bengali', sans-serif;
  --font-body-bn: 'Noto Sans Bengali', sans-serif;
}
```

### Type Scale (Major Third - 1.25)

| Level | Size | Weight | Line Height | Usage |
|-------|------|--------|-------------|-------|
| Hero | 4rem (64px) | 700 | 1.1 | Hero headlines |
| H1 | 3rem (48px) | 700 | 1.2 | Page titles |
| H2 | 2.25rem (36px) | 600 | 1.3 | Section headings |
| H3 | 1.875rem (30px) | 600 | 1.4 | Subsection headings |
| H4 | 1.5rem (24px) | 600 | 1.4 | Card titles |
| H5 | 1.25rem (20px) | 600 | 1.5 | Small headings |
| H6 | 1rem (16px) | 600 | 1.5 | Labels |
| Body Large | 1.125rem (18px) | 400 | 1.6 | Lead paragraphs |
| Body | 1rem (16px) | 400 | 1.6 | Regular text |
| Body Small | 0.875rem (14px) | 400 | 1.5 | Captions |
| Caption | 0.75rem (12px) | 400 | 1.5 | Fine print |

### Typography Patterns

```css
/* Hero Text */
.hero-title {
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 700;
  line-height: 1.1;
}

/* Section Heading */
.section-title {
  font-size: clamp(1.75rem, 3vw, 2.25rem);
  font-weight: 600;
  line-height: 1.3;
  margin-bottom: 1rem;
}

/* Section Subtitle */
.section-subtitle {
  font-size: 1.125rem;
  color: var(--gray-600);
  max-width: 600px;
}
```

---

## Spacing System

### Base Unit: 4px

| Token | Value | Usage |
|-------|-------|-------|
| space-1 | 4px | Tight spacing |
| space-2 | 8px | Icon gaps |
| space-3 | 12px | Small padding |
| space-4 | 16px | Default padding |
| space-5 | 20px | Medium padding |
| space-6 | 24px | Section gaps |
| space-8 | 32px | Large gaps |
| space-10 | 40px | Section padding |
| space-12 | 48px | Large sections |
| space-16 | 64px | Hero spacing |
| space-20 | 80px | Major sections |

### Section Spacing
- Standard section padding: `80px 0` (vertical)
- Container max-width: `1280px`
- Container padding: `0 24px` (mobile), `0 48px` (desktop)

---

## Components

### Buttons

#### Primary Button
```css
.btn-primary {
  background: linear-gradient(135deg, var(--primary-600), var(--primary-700));
  color: white;
  padding: 14px 32px;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1rem;
  transition: all 0.3s ease;
  box-shadow: 0 4px 6px rgba(27, 94, 32, 0.2);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 12px rgba(27, 94, 32, 0.3);
}
```

#### Secondary Button
```css
.btn-secondary {
  background: var(--secondary-500);
  color: var(--gray-900);
  padding: 14px 32px;
  border-radius: 8px;
  font-weight: 600;
}
```

#### Outline Button
```css
.btn-outline {
  background: transparent;
  border: 2px solid var(--primary-600);
  color: var(--primary-600);
  padding: 12px 30px;
  border-radius: 8px;
}
```

### Cards

#### Program Card
```css
.program-card {
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}

.program-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);
}

.program-card__image {
  height: 200px;
  object-fit: cover;
}

.program-card__content {
  padding: 24px;
}
```

#### Impact Stat Card
```css
.stat-card {
  text-align: center;
  padding: 32px;
  background: white;
  border-radius: 16px;
  border: 1px solid var(--gray-200);
}

.stat-card__number {
  font-size: 3rem;
  font-weight: 700;
  color: var(--primary-600);
}

.stat-card__label {
  color: var(--gray-600);
  font-size: 1rem;
}
```

### Forms

#### Input Field
```css
.input-field {
  width: 100%;
  padding: 14px 16px;
  border: 2px solid var(--gray-300);
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.3s ease;
}

.input-field:focus {
  outline: none;
  border-color: var(--primary-500);
}
```

#### Form Label
```css
.form-label {
  display: block;
  font-weight: 500;
  margin-bottom: 8px;
  color: var(--gray-700);
}
```

---

## Layout Patterns

### Container
```css
.container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 24px;
}

@media (min-width: 768px) {
  .container {
    padding: 0 48px;
  }
}
```

### Grid System
```css
.grid {
  display: grid;
  gap: 24px;
}

.grid-2 {
  grid-template-columns: repeat(2, 1fr);
}

.grid-3 {
  grid-template-columns: repeat(3, 1fr);
}

.grid-4 {
  grid-template-columns: repeat(4, 1fr);
}

@media (max-width: 768px) {
  .grid-2,
  .grid-3,
  .grid-4 {
    grid-template-columns: 1fr;
  }
}
```

### Section Layout
```css
.section {
  padding: 80px 0;
}

.section-header {
  text-align: center;
  margin-bottom: 48px;
}
```

---

## Animations

### Transitions
```css
/* Standard transition */
.transition {
  transition: all 0.3s ease;
}

/* Smooth hover */
.hover-lift {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.hover-lift:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
}
```

### Keyframe Animations
```css
/* Fade In Up */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Counter Animation */
@keyframes countUp {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* Pulse for CTAs */
@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}
```

### Scroll Animations
```css
.reveal {
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.6s ease;
}

.reveal.active {
  opacity: 1;
  transform: translateY(0);
}
```

---

## Icons

### Icon Sizes
- Small: 16px
- Medium: 24px (default)
- Large: 32px
- XL: 48px

### Icon Usage
- Use Font Awesome 6 or Lucide Icons
- Consistent stroke width
- Color inherits from parent or uses brand colors

---

## Shadows

```css
:root {
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.07);
  --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1);
  --shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.1);
  --shadow-glow: 0 0 20px rgba(76, 175, 80, 0.3);
}
```

---

## Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| radius-sm | 4px | Small elements |
| radius-md | 8px | Buttons, inputs |
| radius-lg | 12px | Cards |
| radius-xl | 16px | Large cards |
| radius-2xl | 24px | Hero sections |
| radius-full | 9999px | Pills, avatars |

---

## Responsive Breakpoints

```css
/* Mobile First */
/* sm: 640px */
/* md: 768px */
/* lg: 1024px */
/* xl: 1280px */
/* 2xl: 1536px */
```

### Responsive Patterns
- Single column on mobile
- 2 columns on tablet (md)
- 3-4 columns on desktop (lg+)
- Navigation becomes hamburger on mobile
- Font sizes scale with viewport

---

## Z-Index Scale

| Level | Z-Index | Usage |
|-------|---------|-------|
| Background | 0 | Base layer |
| Content | 10 | Main content |
| Sticky | 100 | Sticky headers |
| Dropdown | 200 | Dropdown menus |
| Modal | 300 | Modals, overlays |
| Toast | 400 | Notifications |
| Tooltip | 500 | Tooltips |

---

## Image Guidelines

### Aspect Ratios
- Hero banners: 16:9 or 21:9
- Card images: 4:3 or 16:9
- Team photos: 1:1 (square)
- Gallery: Mixed, but consistent per section

### Image Sizes
- Hero: 1920x1080px
- Card: 800x600px
- Thumbnail: 400x300px
- Avatar: 200x200px

### Image Treatment
- Slight overlay for text readability
- Consistent color grading (warm, hopeful)
- Alt text for accessibility
- Lazy loading for performance
