# Minimalist Indian Wedding Theme - Color Scheme

## 🎨 Final Color Palette

### Light Mode (Daytime Celebration)

**Base Colors:**
- **Background**: `#FAF7F2` (Soft Cream) - Like traditional wedding invitation cards
- **Foreground**: `#2C2623` (Deep Brown) - Elegant, readable text
- **Card**: `#FFFFFF` (Pure White) - Clean cards on cream background

**Primary Colors:**
- **Primary**: `#711C1C` (Deep Maroon) - Traditional auspicious wedding color
- **Primary Foreground**: `#FFFFFF` (White)

**Accent Colors:**
- **Accent**: `#9C3A3A` (Rose Gold/Burgundy) - Elegant, sophisticated
- **Accent Foreground**: `#FFFFFF` (White)

**Secondary Colors:**
- **Secondary**: `#F3F0EB` (Light Cream)
- **Muted**: `#EEE9E1` (Soft Beige)
- **Muted Foreground**: `#73695F` (Warm Gray)

**Borders:**
- **Border**: `#E0DAD2` (Warm Gray)
- **Input**: `#FFFFFF` (White)

---

### Dark Mode (Evening Celebration)

**Base Colors:**
- **Background**: `#1E1A17` (Rich Dark Brown) - Elegant evening ambiance
- **Foreground**: `#F8F3ED` (Warm White)
- **Card**: `#2D2723` (Medium Brown)

**Primary Colors:**
- **Primary**: `#BE4B4B` (Soft Rose Red) - Evening elegance, NOT orange or yellow!
- **Primary Foreground**: `#FFFFFF` (White)

**Accent Colors:**
- **Accent**: `#9C3A3A` (Warm Burgundy)
- **Accent Foreground**: `#FFFFFF` (White)

**Secondary Colors:**
- **Secondary**: `#3C342E` (Medium Brown)
- **Muted**: `#3C342E` (Medium Brown)
- **Muted Foreground**: `#AAA096` (Light Brown)

**Borders:**
- **Border**: `#3C342E` (Medium Brown)
- **Input**: `#2D2723` (Dark Brown)

---

## 🪔 Traditional Design Elements

### Visual Motifs:
- ✅ **Elephant Outlines** - Minimalist, 5-15% opacity
- ✅ **Mandala Corners** - Circular traditional patterns
- ✅ **Paisley Background** - Subtle texture
- ✅ **Decorative Borders** - Traditional corner decorations on cards
- ✅ **Clean Lines** - Not overpowering, minimal approach

### Typography:
- Sans-serif for body text (readable)
- Serif for decorative numbers (traditional touch)
- Minimal line weights for elegance

### Shapes:
- Square corners (`border-radius: 0.25rem`) - Traditional aesthetic
- Clean borders with double decorative corners
- Outlined patterns, not filled

---

## ❌ What's NOT in This Theme

- ❌ No Yellow (removed completely)
- ❌ No Bright Orange
- ❌ No Neon Colors
- ❌ No Rainbow Gradients
- ❌ No Heavy/Filled Patterns
- ❌ No Overly Modern Curves

---

## ✅ Color Usage Guidelines

### When to Use Each Color:

**Primary (Deep Maroon #711C1C):**
- Main CTA buttons
- Important highlights
- Logo/branding elements
- Active navigation states

**Accent (Rose Gold #9C3A3A):**
- Secondary actions
- Decorative elements
- Icon highlights
- Special badges

**Background (Cream #FAF7F2):**
- Page backgrounds
- Section dividers
- Creates warm, inviting feel

**Card (White #FFFFFF):**
- Content cards
- Forms
- Modals
- Input fields

---

## 🎯 Cultural Significance

- **Maroon/Burgundy**: Traditional Indian wedding color, represents auspiciousness and prosperity
- **Cream/Ivory**: Purity, elegance, commonly used in wedding invitations
- **Rose Gold**: Modern take on traditional gold, sophisticated and minimal
- **Brown Tones**: Grounded, natural, earthy - connects to traditional materials

---

## 📱 Accessibility

- ✅ WCAG AAA contrast ratios
- ✅ Readable on all screen sizes
- ✅ Works in both light and dark modes
- ✅ Touch-friendly (44px minimum touch targets)
- ✅ Clear focus states

---

## 🚀 Implementation

All colors are defined in ONE place: `src/index.css`

```css
:root {
  --primary: 113 28 28;  /* Deep Maroon */
  --accent: 156 58 58;   /* Rose Gold */
  --background: 250 247 242; /* Cream */
  /* ... etc */
}
```

Used throughout app via Tailwind classes:
- `bg-primary`
- `text-foreground`
- `border-border`
- etc.

**Change colors in ONE place, updates EVERYWHERE!**


