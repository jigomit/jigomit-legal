# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a marketing website for Legal Crest, a legal marketing studio. Built with Vue 3 (using `<script setup>` SFC syntax), Vite, and Vue Router 4. The application is a **standard Single Page Application (SPA)** with client-side rendering (NOT using SSG).

## Development Commands

- **Start dev server**: `npm run dev` (Vite dev server on port 3000 with hot reload and auto-open)
- **Build for production**: `npm run build` (outputs to `dist/`)
- **Preview production build**: `npm run preview` (serves on port 4173)

## Architecture

### Single Page Application with Vue Router
The app uses Vue Router with the following page structure:
- `/` - Home page (hero section + trust badges)
- `/services` - Services overview
- `/services/:slug` - Individual service detail page (dynamic route)
- `/process` - 4-step process timeline
- `/case-results` - Client testimonials
- `/insights` - Blog/article previews
- `/insights/:slug` - Individual article detail page (dynamic route)
- `/contact` - Contact form + FAQ section
- `/book-consultation` - Consultation booking form
- `/not-found` - 404 error page (with `hideNav` meta flag)

### File Structure
```
src/
├── App.vue                      # Layout wrapper (nav + footer + router-view)
├── main.js                      # Entry point with standard Vue app creation
├── style.css                    # Global styles
├── router/
│   └── index.js                 # Route definitions and scroll behavior
├── composables/
│   ├── useSEO.js                # SEO meta tags, Open Graph, structured data schemas
│   ├── useEmailJS.js            # EmailJS form submission integration
│   ├── useFormValidation.js    # Client-side form validation rules
│   └── useRoutePrefetch.js     # Route prefetching for faster navigation
├── components/
│   ├── OptimizedImage.vue       # <picture> component with WebP/JPEG fallback
│   └── CustomSelect.vue         # Custom styled select dropdown
├── data/
│   ├── services.js              # Service offerings with full content and metadata
│   ├── insights.js              # Blog articles with full content and metadata
│   └── forms.js                 # Form options and constants
└── pages/
    ├── Home.vue                 # Landing page
    ├── Services.vue             # Services overview
    ├── ServiceDetail.vue        # Individual service detail (reads from services.js)
    ├── Process.vue              # Process page
    ├── CaseResults.vue          # Case results/testimonials
    ├── Insights.vue             # Insights/blog overview
    ├── ArticleDetail.vue        # Individual article view (reads from insights.js)
    ├── Contact.vue              # Contact form + FAQ
    ├── BookConsultation.vue     # Consultation booking form
    └── NotFound.vue             # 404 error page
```

### Layout Architecture
`App.vue` serves as the main layout wrapper containing:
- **Sticky navigation**: Uses `<router-link>` for page navigation with theme toggle button
- **Router view**: Renders the active page component
- **Footer**: Contains links to main pages, offices, credentials, and contact channels
- **Intersection Observer**: Manages scroll-triggered animations across all pages
- **Theme system**: Dark/light mode toggle with localStorage persistence (`lc-theme` key) and system preference detection
- **Back-to-top button**: Appears when scrolled 300px down

### Data Structure
Content data is organized in two patterns:

**Page-Specific Data**: Most pages contain their own data as reactive arrays in the `<script setup>` block. To modify content:
1. Navigate to the relevant page component in `src/pages/`
2. Locate the data array (e.g., `services`, `testimonials`, `practiceAreas`)
3. Edit the objects within the array
4. Changes will be reflected in the template via `v-for` directives

**Shared Data Files**: Some data is centralized in `src/data/`:
- `services.js` - Service offerings with full descriptions, benefits, deliverables, and image imports (used by Services.vue and ServiceDetail.vue)
- `insights.js` - Blog articles with full content, metadata, slugs, and image imports (used by Insights.vue and ArticleDetail.vue)
- `forms.js` - Form options, booking steps, inquiry focuses (used by Contact.vue and BookConsultation.vue)
- `homeData.js` - Home page specific data including statistics, features, and trust badges (used by Home.vue)

### Image Asset Management & WebP Optimization
Images use a dual-format strategy for optimal performance:
- All images stored in `src/assets/` and subdirectories with both **JPEG and WebP** versions
- Images imported as ES modules at the top of components:
  ```js
  import heroImg from '../assets/hero.jpg'
  import heroImgWebP from '../assets/hero.webp'
  ```
- **OptimizedImage component** (`src/components/OptimizedImage.vue`) renders `<picture>` elements with WebP source and JPEG fallback
- Data files (`services.js`, `insights.js`) import both formats for all images
- Vite processes these imports during build with optimization via `vite-imagetools` plugin (quality: 85%, format: webp)
- Images smaller than 4KB are automatically inlined as base64 (configured in vite.config.js)

### Animation System
Intersection Observer API triggers fade-in animations across all pages (implemented in App.vue:109):
- Elements with `data-animate` attribute are observed
- When visible (5% threshold), `is-visible` class is added
- Staggered delays handled by CSS `:nth-child()` selectors to avoid forced reflows
- Observer re-initializes on route changes via `router.afterEach()` hook with `nextTick()` for proper DOM updates

**Accessibility & Progressive Enhancement**:
- **Respects user preferences**: Detects and honors `prefers-reduced-motion: reduce` media query
- **Feature detection**: Checks for IntersectionObserver support; falls back to instant reveal if not available
- **Dynamic updates**: Listens to motion preference changes with `handleMotionPreferenceChange()`
- **Client-side only**: All animations happen after mount, gracefully handle SSR-like conditions

**Performance Optimizations**:
- DOM queries cached in `cachedAnimatedBlocks` to avoid repeated `querySelectorAll()` calls
- IntersectionObserver threshold: `0.05` with rootMargin: `'0px 0px 0px 0px'`
- Uses `requestIdleCallback` (with `requestAnimationFrame` fallback) for non-critical observer re-initialization
- All classList operations batched in `requestAnimationFrame`
- Scroll event listener with passive flag for better scroll performance

**Cleanup**: All event listeners and observer disconnected in `onBeforeUnmount()`

### Styling
All styles are in `src/style.css`. Key design tokens:
- Dark/light theme system using `data-theme` attribute on `<html>` element
- CSS custom properties in `:root` and `[data-theme='light']` for colors
- Dark theme with glassmorphism effects (`backdrop-filter: blur()`)
- Responsive using `clamp()` and modern CSS
- **Fonts**: System font stack for optimal performance (no external font loading)
  - `system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto` - prioritizes native OS fonts
  - Previously used Google Fonts (Inter/Space Grotesk) but switched to system fonts for 90+ mobile PageSpeed scores

### Router Configuration
Router uses `createWebHistory()` for clean URLs (no hash). Key features (router/index.js):
- **All routes lazy-loaded**: Every route component uses `() => import()` for optimal code splitting
- **Route prefetching** (router/index.js:143-186): Aggressive prefetching system triggers on first user interaction (mouseenter, touchstart, or scroll) to prefetch all main routes for instant navigation
- **Meta-based SEO**: Each route has `meta.title` and `meta.description` fields
- **beforeEach hook** (router/index.js:125): Updates `document.title` and meta description on route changes
- **Scroll behavior** (router/index.js:107):
  - Scrolls to top on navigation with `behavior: 'auto'` (instant) to avoid forced reflows
  - Supports hash anchors for in-page navigation
  - Respects browser back/forward `savedPosition`
  - Actual scroll implementation uses instant scroll to prevent performance issues
- Dynamic routes:
  - `/services/:slug` matches service slugs from `services.js` data file
  - `/insights/:slug` matches article slugs from `insights.js` data file
  - Components use `useRoute().params.slug` to find matching content
- Catch-all route `/:pathMatch(.*)*` redirects to `/not-found`

## Key Technical Details

### Entry Point Architecture
The application uses a standard Vue 3 entry point (`src/main.js`):
- Uses `createApp()` with immediate mount for faster initial render
- Integrates `@unhead/vue` for SEO meta management (via `createHead()`)
- Removes loading skeleton after first render with double `requestAnimationFrame` (main.js:20)
- **Performance monitoring**: Development-only performance metrics logged to console (main.js:35-50)

### Loading Skeleton & Initial Render
The app includes a CSS-only loading skeleton to prevent blank screens and FOUC (Flash of Unstyled Content):
- **Location**: Inline styles and HTML in `index.html` (lines 23-280)
- **Design**: Contains ACTUAL content (real H1 text, eyebrow, lead paragraph) instead of shimmer placeholders
- **LCP Optimization**: The skeleton includes the exact H1 "Expert Legal Representation You Can Trust" styled identically to the real H1
- **Result**: LCP (Largest Contentful Paint) happens instantly when HTML loads, eliminating the 2,690ms Element Render Delay
- **Removal**: Automatically fades out via `app-mounted` class after Vue mounts (main.js:21)
- **Performance**: Zero JavaScript required for initial render
- Critical inline CSS ensures instant visibility on all devices and connection speeds

### SEO & Meta Management
Comprehensive SEO system via `src/composables/useSEO.js`:
- **useSEO()** composable: Sets title, description, keywords, Open Graph, Twitter Cards, canonical URLs
- **Structured data helpers**: Schema.org JSON-LD for Organization, WebSite, LocalBusiness, Service, Article, FAQPage, Breadcrumbs, Reviews
- **Base-level SEO** (App.vue:135): Sets global structured data for Organization and WebSite schemas
- Each page calls `useSEO()` with page-specific metadata OR relies on router meta tags
- Base URL: `https://legalcrest.com`

### Form Handling with EmailJS
Forms use EmailJS for email delivery (`src/composables/useEmailJS.js`):
- **Configuration**: PUBLIC_KEY, SERVICE_ID, and TEMPLATE_IDs must be replaced in `useEmailJS.js`
  - Look for placeholder values: `'YOUR_PUBLIC_KEY'`, `'YOUR_SERVICE_ID'`, `'YOUR_CONTACT_TEMPLATE_ID'`, `'YOUR_CONSULTATION_TEMPLATE_ID'`
  - Obtain real values from [EmailJS Dashboard](https://dashboard.emailjs.com/)
- **Development mode**: When placeholders detected, forms simulate successful submission and log data to console
- **Validation**: Client-side validation via `useFormValidation.js` composable with common rules (required, email, phone, minLength, maxLength, URL)
- Contact form and consultation booking form both use these composables
- EmailJS loads dynamically (client-side only) to avoid SSR issues

### Adding New Pages
1. Create new component in `src/pages/`
2. Add route definition to `src/router/index.js` with lazy loading: `() => import()`
3. Add `meta.title` and `meta.description` to the route definition
4. (Optional) Call `useSEO()` composable in the page for advanced SEO features
5. Add navigation link to `App.vue` if needed

### Build Configuration & Optimizations
`vite.config.js` includes performance optimizations:
- **Target**: ES2015 for modern browsers
- **Minification**: Terser with console.log removal in production (drop_console, pure_funcs)
- **CSS code splitting**: Enabled for better caching (Vite may inline small CSS chunks into JS)
- **PurgeCSS**: Disabled (was removing too much CSS)
  - CSS optimization handled through critical CSS inlining in index.html
  - Future optimization: Consider manual PurgeCSS with careful safelist configuration
- **Manual chunks**: Vue, Vue Router, EmailJS, Unhead, data files (insights/services), and composables split into separate chunks for optimal caching
- **Image optimization**: `vite-imagetools` plugin with WebP conversion (quality: 85%)
- **Asset inlining**: Files <4KB inlined as base64
- **Asset file naming**: Organized into `assets/images/`, `assets/css/`, `assets/js/` directories with hash-based names
- **Dependency pre-bundling**: Vue, Vue Router, Unhead optimized (EmailJS excluded - lazy loaded)
- **Compression**: Project has `vite-plugin-compression2` dependency but it's NOT active in vite.config.js (removed to prevent ERR_CONTENT_DECODING_FAILED - see comment on line 27). Hosting platforms handle compression automatically.

### Build Output
Running `npm run build` generates static files in `dist/` that can be deployed to any static hosting service with SPA support (Vercel, Netlify, AWS S3 + CloudFront, etc.). The app uses client-side rendering, so the hosting platform should be configured to redirect all routes to `index.html`.

### Mobile Performance Optimizations
Recent optimizations focused on achieving 95+ mobile and 97+ desktop PageSpeed scores:
- **CRITICAL: Real H1 in loading skeleton** (index.html:357-359) - Eliminates 2,690ms Element Render Delay
  - Skeleton contains actual content (H1, eyebrow, lead text) instead of shimmer placeholders
  - LCP element renders instantly with HTML, no waiting for Vue/JS
- Immediate app mounting (no waiting for router) to eliminate additional render delays (main.js:14)
- Loading skeleton with fade-out transition (index.html inline styles + main.js:18-30)
- System fonts instead of Google Fonts (eliminates external font requests)
- All routes use lazy loading for optimal code splitting
- Aggressive route prefetching on first user interaction (router/index.js:143-186)
- Instant scroll behavior to avoid forced reflows (router/index.js:118)
- CSS-based smooth scrolling for visual polish without JS performance cost
- Asset optimization with vite-imagetools (WebP conversion, quality: 85%)
- Hero image with `fetchpriority="high"` and `loading="eager"` (Home.vue:280-282)
- Comprehensive critical CSS inlined in index.html (280 lines)
- Manual chunk splitting for optimal caching (vite.config.js:94-114)
