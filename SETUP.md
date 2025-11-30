# Setup Guide

## Prerequisites
- Node.js 18+ and npm
- Backend services running (see ../book-my-venue/)

## Step-by-Step Setup

### 1. Install Core Dependencies
```bash
npm install
```

### 2. Install Tailwind CSS
```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### 3. Install Shadcn/ui
```bash
npx shadcn@latest init
```
When prompted:
- Style: **Default**
- Color: **Zinc** (or your preference)
- CSS variables: **Yes**

### 4. Install Essential Packages
```bash
# State & Data Fetching
npm install @tanstack/react-query axios zustand

# Routing
npm install react-router-dom

# Forms & Validation
npm install react-hook-form zod @hookform/resolvers

# Utilities
npm install date-fns clsx tailwind-merge lucide-react sonner
```

### 5. Start Development Server
```bash
npm run dev
```

Visit: http://localhost:5173

## Environment Variables

Create `.env` file:
```env
VITE_API_BASE_URL=http://localhost:8080
VITE_VENUE_API_URL=http://localhost:8081
VITE_BOOKING_API_URL=http://localhost:8082
VITE_PAYMENT_API_URL=http://localhost:8083
VITE_SEARCH_API_URL=http://localhost:8084
```

## First Components to Add

Use Shadcn to add these components:
```bash
npx shadcn@latest add button
npx shadcn@latest add input
npx shadcn@latest add card
npx shadcn@latest add form
npx shadcn@latest add dialog
npx shadcn@latest add dropdown-menu
npx shadcn@latest add toast
```

---

You're ready to start building! 🚀



