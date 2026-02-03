# Ukiyo Productions - Premium Brand Website

## Project Overview
A premium, high-end brand website for Ukiyo Productions - a creative branding and content activation agency. The design is inspired by wearemotto.com with a unique "black and white marble lava lamp" aesthetic featuring dynamic, scroll-triggered animations.

## Tech Stack
- **Frontend:** React 18 with React Router DOM
- **Styling:** TailwindCSS
- **Animations:** Framer Motion
- **Build Tool:** Create React App
- **Backend (planned):** FastAPI
- **Database (planned):** MongoDB

## Current State: Frontend-Only (Mock Data)

### Implemented Pages

#### Home Page (`/`)
- **HeroSection:** Full-screen hero with animated canvas marble/lava lamp effect, mouse-tracking blob, gradient text, dual CTAs
- **MarqueeLogos:** Infinite scrolling brand logos (two rows, opposite directions)
- **BigStatement:** Large quote section with gradient text animation
- **ServicesSection:** 6 service cards with icons, hover effects, and staggered reveal
- **WorkSection:** 2 featured case studies + 2 smaller project cards
- **StatsSection:** 4 animated counters with number animations
- **TestimonialsSection:** Carousel with 4 testimonials, prev/next navigation, dot indicators
- **AboutSection:** Company intro with team image, floating stat cards, CTA

#### Services Page (`/services`)
- **ServicesHero:** Full-screen hero with animated canvas, giant "SERVICES" background text
- **ServicesIntro:** Two-column layout with mission statement and CTA
- **ServicesGrid:** 6 detailed service cards with features, icons, hover states
- **ProgramsSection:** 3 engagement model cards (Launch, Scale, Transform)
- **ProcessSection:** 4-step timeline with icons

#### Work Page (`/work`)
- Case study cards with images, category tags, results

#### About Page (`/about`)
- Team member profiles, company story, values

#### Blog Page (`/blog`)
- Blog post cards with categories, dates, read times

#### Contact Page (`/contact`)
- Contact form, company info, locations

### Layout Components
- **Navbar:** Fixed header with logo, navigation links, mobile menu (hamburger), CTA button
- **Footer:** Large CTA section, 4-column link grid, social icons, copyright
- **PageTransition:** Framer Motion page enter/exit animations
- **SmoothScroll:** Smooth scrolling behavior wrapper

## Design System

### Colors
- Primary: Black (#000000)
- Text: White (#FFFFFF)
- Gradients: White to gray for emphasis text
- Borders: White at 5-10% opacity
- Backgrounds: White at 1-5% opacity

### Typography
- Headings: Space Grotesk
- Body: Inter
- Sizes: Responsive clamp values

### Animations
- Canvas-based marble/lava lamp effect (radial gradients)
- Framer Motion whileInView triggers
- Staggered reveal for cards
- Number counter animations
- Carousel transitions
- Hover state micro-interactions

## Data Structure (Mock)
Located at `/app/frontend/src/data/mock.js`:
- `companyInfo`: Company details, taglines, locations
- `services`: 6 services with features, images
- `caseStudies`: 4 portfolio projects with results
- `testimonials`: 5 client testimonials
- `stats`: 5 key metrics
- `clients`: 8 brand logos
- `teamMembers`: 4 team profiles
- `blogPosts`: 3 sample posts
- `navigation`: 6 nav items
- `footerLinks`: Services, Company, Social links

## Known Constraints
- Babel plugin (`visual-edits/babel-metadata-plugin.js`) causes stack overflow with complex nested JSX structures
- Solution: Use explicit JSX instead of `.map()` loops for animated components

## Completed (December 2025)
- [x] Multi-page React application with routing
- [x] Home page with all sections and animations
- [x] Services page with all sections and animations
- [x] Work, About, Blog, Contact pages
- [x] Responsive navbar with mobile menu
- [x] Footer with CTA and link columns
- [x] Marble lava lamp canvas animation
- [x] Scroll-triggered animations
- [x] Testimonials carousel
- [x] Animated stat counters
- [x] All pages tested and working

## Future Tasks (Backlog)
- [ ] Backend API integration (FastAPI)
- [ ] MongoDB database setup
- [ ] CMS for content management
- [ ] Contact form backend
- [ ] Blog post detail pages
- [ ] Case study detail pages
- [ ] SEO optimization
- [ ] Performance optimization
- [ ] Analytics integration

## File Structure
```
/app
├── frontend/
│   ├── src/
│   │   ├── App.js                    # Main app with routing
│   │   ├── index.css                 # Global styles
│   │   ├── components/
│   │   │   ├── layout/               # Navbar, Footer, PageTransition, SmoothScroll
│   │   │   ├── shared/               # Shared components
│   │   │   └── ui/                   # Shadcn UI components
│   │   ├── data/
│   │   │   └── mock.js               # All mock data
│   │   └── pages/
│   │       ├── Home/                 # 8 section components
│   │       ├── Services/             # 5 section components
│   │       ├── Work/                 # Work page components
│   │       ├── About/                # About page components
│   │       ├── Blog/                 # Blog page components
│   │       └── Contact/              # Contact page components
│   └── package.json
└── backend/
    ├── server.py                     # FastAPI server (not yet integrated)
    └── requirements.txt
```

## Preview URL
https://ukiyo-motion.preview.emergentagent.com
