# Ukiyo Productions - Website Redesign PRD

## Original Problem Statement
The user wants to redesign their brand website, `ukiyoprod.com`, to achieve a premium, highly animated design inspired by `wearemotto.com`. The user has very high expectations, requesting a "$200k-level design" with a "black and white marble lava lamp vibe" and unique, scroll-triggered animations for each section.

## Tech Stack
- **Frontend:** React, React Router DOM
- **Styling:** TailwindCSS with CSS variables for dynamic theming
- **Animation:** Framer Motion
- **Architecture:** Frontend-only (all data is MOCKED in local `.js` files)
- **No Backend Yet** - FastAPI + MongoDB integration is planned for future phases

## Current State (Updated: Feb 2025)

### ✅ COMPLETED

#### Phase 1: Core Pages - Dark Marble Theme
- [x] Homepage with animated marble canvas background
- [x] Hero section with gradient text animations
- [x] Services overview with interactive cards
- [x] Work/Case studies section with hover effects
- [x] Stats section with animated counters
- [x] Testimonials carousel
- [x] Transformation section (Before/After comparison)
- [x] CTA sections throughout

#### Phase 2: All Site Pages - Dark Theme Migration
- [x] About page with team members, culture code, accomplishments
- [x] Work page with filterable project grid
- [x] Blog page with category browsing
- [x] Blog category landing pages
- [x] Services page with 6 category cards
- [x] 12 Service detail pages with 3-tier pricing + FAQs
- [x] Contact page with form and contact information
- [x] Navbar (already dark)
- [x] Footer (already dark)

#### Phase 3: Special Features
- [x] Service Bundle Section (toggleable pricing calculator with 20-70% discounts)
- [x] "We Don't Work With Assholes" popup (triggers at 70% scroll)
- [x] Funny Infographic (With Ukiyo vs Without Ukiyo comparison)
- [x] 4D Interactive Use Cases Section on service detail pages
- [x] MarbleCanvas component for animated backgrounds

### CSS Theme System
Key classes defined in `/app/frontend/src/index.css`:
- `glass-card`: Glassmorphism card styling
- `liquid-marble`: Animated marble background effects  
- `marble-veins`: Subtle marble texture
- `shimmer-btn`: Shimmer animation for buttons
- `text-glow`: Text glow effect
- `animated-border`: Rotating gradient border

### File Structure
```
/app/frontend/src/
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   └── PageTransition.jsx
│   └── ui/ (shadcn components)
├── data/
│   ├── mock.js
│   ├── serviceDetails.js
│   └── useCaseData.js
├── pages/
│   ├── Home/
│   │   ├── HomePage.jsx
│   │   ├── HeroSection.jsx
│   │   ├── BigStatement.jsx
│   │   ├── MarqueeLogos.jsx
│   │   ├── ServicesSection.jsx
│   │   ├── ServiceBundleSection.jsx
│   │   ├── TransformationSection.jsx
│   │   ├── WorkSection.jsx
│   │   ├── StatsSection.jsx
│   │   ├── TestimonialsSection.jsx
│   │   ├── AssholesPopup.jsx
│   │   └── FunnyInfographic.jsx
│   ├── About/AboutPage.jsx
│   ├── Work/WorkPage.jsx
│   ├── Blog/
│   │   ├── BlogPage.jsx
│   │   └── BlogCategoryPage.jsx
│   ├── Services/
│   │   ├── ServicesPage.jsx
│   │   ├── ServicesHero.jsx
│   │   ├── ServicesIntro.jsx
│   │   ├── ServicesCategoryGrid.jsx
│   │   └── details/
│   │       ├── ServiceDetailPage.jsx
│   │       └── UseCasesSection4D.jsx
│   └── Contact/
│       ├── ContactPage.jsx
│       ├── ContactHero.jsx
│       ├── ContactForm.jsx
│       └── ContactInfo.jsx
├── App.js
└── index.css
```

## P0: Upcoming Tasks
1. **Site-Wide Content Polish**
   - Replace placeholder/repetitive content with unique, compelling copy
   - Enhance each page with more dynamic "trippie" animations
   - Source and integrate unique, high-quality icons and visual assets

## P1: Future Tasks  
1. **Backend Integration**
   - FastAPI backend setup
   - MongoDB database integration
   - Replace mock data with API calls
   - Contact form submission to backend
   - Blog CMS functionality

2. **Additional Enhancements**
   - Blog article detail pages
   - Work/Case study detail pages
   - Search functionality
   - Newsletter integration

## Test Reports
- `/app/test_reports/iteration_8.json` - Dark marble theme (100% PASS)
- `/app/test_reports/iteration_7.json` - White theme + New features (100% PASS)
- `/app/test_reports/iteration_6.json` - 4D Use Cases feature (100% PASS)

## Important Notes
- **ALL DATA IS MOCKED** - No backend exists yet
- Services, pricing, blog articles, team members, and case studies are all hardcoded
- The `babel-metadata-plugin.js` error can occur with large components - solution is to refactor into smaller child components
