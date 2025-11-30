# Visual Guide - What You Should See

## 🎨 Light Mode (Default)

### Background:
- Soft **CREAM** color (`#FAF7F2`) - Like a wedding invitation card
- NOT yellow, NOT white - warm cream

### Header:
- White/cream background with subtle transparency
- Logo: **Deep Maroon** square (`#711C1C`) with white building icon
- Text: Dark brown
- Buttons: Maroon when primary

### Home Page Hero:
- Cream background with subtle paisley pattern
- **Outlined elephant motifs** in corners (very subtle, ~5% opacity)
- **Mandala corner decorations** (circular patterns)
- Badge: "Trusted by 10,000+" with rose gold star
- Heading: Dark brown text with **"Venue"** in maroon
- Buttons:
  - "Browse Venues": Deep maroon background, white text
  - "Get Started": Outlined, transparent

### Feature Cards:
- **Pure white cards** on cream background
- **Traditional corner decorations** (small L-shaped borders)
- Icon backgrounds: Light maroon/rose
- Text: Dark brown

### How It Works Section:
- Beige/cream background
- White cards with decorative corners
- Large serif numbers in light maroon

### CTA Section:
- **Deep maroon background**
- White text
- Decorative bronze/copper lines top and bottom
- Mandala pattern background (subtle)

---

## 🌙 Dark Mode

### Background:
- **Rich dark brown** (`#1E1A17`) - NOT black, warm brown
- Evening celebration vibe

### Header:
- Dark brown with transparency
- Logo: **Soft rose/maroon** (`#BE4B4B`)
- Text: Warm white

### Home Page:
- Dark brown background
- Same elephant and mandala motifs (light colored)
- Soft rose/burgundy for primary actions
- Warm white text

### Cards:
- Medium brown cards (`#2D2723`)
- Warm white text
- Rose accents

---

## ❌ What You Should NOT See:

- ❌ **NO YELLOW** anywhere!
- ❌ NO bright orange
- ❌ NO lime/chartreuse
- ❌ NO neon colors
- ❌ NO pure black backgrounds (should be warm brown)
- ❌ NO sharp blue (we're using maroon/rose)

---

## ✅ Key Visual Elements:

### Colors You SHOULD See:
- ✅ Cream/Ivory backgrounds
- ✅ Deep maroon (`#711C1C`) for primary actions
- ✅ Rose gold/burgundy (`#9C3A3A`) for accents
- ✅ Warm browns for text
- ✅ Pure white for cards (light mode)
- ✅ Rich dark brown for backgrounds (dark mode)

### Design Elements:
- ✅ Outlined elephant motifs (subtle in background)
- ✅ Circular mandala patterns in corners
- ✅ Traditional L-shaped corner decorations on cards
- ✅ Paisley background pattern (very subtle)
- ✅ Square-ish corners (not super rounded)
- ✅ Clean, minimal lines

---

## 🔄 If You Still See Yellow:

1. **Hard refresh**: `Ctrl + Shift + R` (Windows) or `Cmd + Shift + R` (Mac)
2. **Clear browser cache**
3. **Close dev server** and restart: `npm run dev`
4. Check the **browser DevTools** > Elements > `<html>` tag
   - Should have HSL values like `hsl(250 247 242)` for background
   - Should NOT have any yellow HSL values (like `hsl(60 100% 50%)`)

---

## 📸 Color Reference:

### Light Mode Palette:
```
Background: #FAF7F2 (Cream)
Primary:    #711C1C (Deep Maroon)
Accent:     #9C3A3A (Rose Gold)
Text:       #2C2623 (Dark Brown)
Cards:      #FFFFFF (White)
```

### Dark Mode Palette:
```
Background: #1E1A17 (Dark Brown)
Primary:    #BE4B4B (Soft Rose)
Accent:     #9C3A3A (Burgundy)
Text:       #F8F3ED (Warm White)
Cards:      #2D2723 (Medium Brown)
```

---

## 🎯 Testing:

Visit these pages to verify colors:
1. **Home** (`/`) - Should see cream bg, maroon buttons, elephant motifs
2. **Venues** (`/venues`) - Cards should be white on cream
3. **Login** (`/login`) - Form should have maroon accent
4. **Header** - Logo should be deep maroon square

Toggle **dark mode** - everything should shift to warm browns with rose accents.

---

**If everything looks good: You have a proper minimalist Indian wedding theme! 🪔**


