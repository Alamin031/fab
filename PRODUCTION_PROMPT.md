# Modern E-commerce Website - Production Build Guide

## Project Overview
Create a modern, responsive, performance-first e-commerce website inspired by Fabrilife.com using Next.js 15, TypeScript, and Tailwind CSS v4.

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 (utility-first design)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Image Optimization**: Next.js Image component
- **Deployment**: Vercel (recommended)

## Key Features
- Responsive header with navigation and mobile menu
- Hero section with CTA buttons
- Product/collection grid with filtering
- Blog section with article previews
- Footer with links and social media
- SEO & performance optimizations
- Accessibility compliance (WCAG 2.1)
- CMS-ready data structure

## Performance & SEO Requirements
- **Core Web Vitals**: Optimize for LCP, FID, CLS
- **Meta Tags**: Dynamic title, description, OG tags
- **Structured Data**: JSON-LD for products/articles
- **Preconnect**: External domains (fonts, CDNs)
- **Image Optimization**: WebP/AVIF formats, lazy loading
- **Code Splitting**: Dynamic imports for large components

## Installation & Setup

### 1. Create Next.js App
```bash
npx create-next-app@latest fabrilife-inspired --typescript --tailwind --eslint --app --src-dir
cd fabrilife-inspired
```

### 2. Install Dependencies
```bash
npm install framer-motion lucide-react clsx tailwind-merge
npm install -D @types/node
```

### 3. Configure Tailwind CSS v4
Create `tailwind.config.ts` with custom theme and components.

### 4. Set Up Project Structure
```
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   ├── products/
│   │   └── page.tsx
│   ├── blog/
│   │   └── page.tsx
│   └── api/
│       ├── products/
│       └── posts/
├── components/
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   └── Badge.tsx
│   ├── layout/
│   │   ├─��� Header.tsx
│   │   ├── Footer.tsx
│   │   └── Navigation.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── ProductGrid.tsx
│   │   ├── BlogSection.tsx
│   │   └── Newsletter.tsx
│   └── common/
│       ├── ProductCard.tsx
│       └── BlogCard.tsx
├── lib/
│   ├── utils.ts
│   ├── constants.ts
│   └── data.ts
└── types/
    ├── product.ts
    └── blog.ts
```

## CMS Integration Options

### Option 1: Sanity (Recommended)
```bash
npm install @sanity/client @sanity/image-url
```

### Option 2: Strapi
```bash
npm install @strapi/sdk-js
```

### Option 3: Shopify Storefront API
```bash
npm install @shopify/storefront-kit
```

### Option 4: Local API (Development)
Use `/api` routes with mock data for rapid prototyping.

## Design System

### Colors
- Primary: Modern blues and teals
- Secondary: Warm oranges and corals
- Neutrals: Grays and whites
- Success/Error: Standard green/red

### Typography
- Headings: Geist Sans (clean, modern)
- Body: Geist Sans
- Code: Geist Mono

### Spacing
- Base unit: 4px (0.25rem)
- Component spacing: 8px, 16px, 24px, 32px
- Section spacing: 48px, 64px, 96px

## Responsive Breakpoints
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

## Accessibility Standards
- Semantic HTML5 elements
- ARIA labels and roles
- Keyboard navigation support
- Focus indicators
- Alt text for images
- Color contrast ratios (4.5:1 minimum)

## Performance Checklist
- [ ] Image optimization (WebP/AVIF)
- [ ] Code splitting and lazy loading
- [ ] Preload critical resources
- [ ] Minimize bundle size
- [ ] Enable gzip compression
- [ ] Use CDN for static assets
- [ ] Implement service worker (optional)

## Deployment (Vercel)

### 1. Connect Repository
Link your GitHub/GitLab repository to Vercel.

### 2. Environment Variables
```env
NEXT_PUBLIC_SITE_URL=https://yoursite.com
SANITY_PROJECT_ID=your_project_id
SANITY_DATASET=production
SANITY_TOKEN=your_token
```

### 3. Build Settings
- Build Command: `npm run build`
- Output Directory: `.next`
- Node Version: 18.x or 20.x

### 4. Domain Configuration
Set up custom domain and SSL certificate.

## Content Management

### Product Schema
```typescript
interface Product {
  id: string;
  name: string;
  price: number;
  images: string[];
  description: string;
  category: string;
  slug: string;
  inStock: boolean;
  featured: boolean;
}
```

### Blog Schema
```typescript
interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  publishedAt: string;
  slug: string;
  tags: string[];
}
```

## Development Workflow

### 1. Start Development Server
```bash
npm run dev
```

### 2. Build for Production
```bash
npm run build
npm start
```

### 3. Lint and Format
```bash
npm run lint
```

## Testing Strategy
- Unit tests: Jest + React Testing Library
- E2E tests: Playwright (optional)
- Accessibility tests: axe-core
- Performance tests: Lighthouse CI

## Browser Support
- Chrome/Edge: Last 2 versions
- Firefox: Last 2 versions
- Safari: Last 2 versions
- Mobile: iOS Safari, Chrome Android

## Security Considerations
- Input validation and sanitization
- CSRF protection
- Content Security Policy (CSP)
- Rate limiting for API endpoints
- Secure headers configuration

## Monitoring & Analytics
- Google Analytics 4
- Core Web Vitals monitoring
- Error tracking (Sentry recommended)
- Performance monitoring

This guide provides a complete foundation for building a modern, scalable e-commerce website that follows industry best practices and performance standards.
