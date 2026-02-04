# Ukiyo Productions - Website Redesign PRD

## Original Problem Statement
The user wants to redesign their brand website, `ukiyoprod.com`, to achieve a premium, highly animated design inspired by `wearemotto.com`. The user has very high expectations, requesting a "$200k-level design" with a "black and white marble lava lamp vibe" and unique, scroll-triggered animations for each section.

## Tech Stack
- **Frontend:** React, React Router DOM
- **Styling:** TailwindCSS with CSS variables for dynamic theming
- **Animation:** Framer Motion + Canvas API for dynamic backgrounds
- **Architecture:** Frontend-only (all data is MOCKED in local `.js` files)
- **No Backend Yet** - FastAPI + MongoDB integration is planned for future phases

## Current State (Updated: Feb 2025)

### ✅ COMPLETED - Latest Session

#### Enhanced "Trusted By Industry Leaders" Section
- [x] Redesigned with animated brand card grid (POLAROID, SXSW, COACHELLA, WANDRD, ADIDAS, APPLE, SPOTIFY, NIKE)
- [x] Added dual-direction animated marquee with text strokes
- [x] Glass-card hover effects with shimmer animation
- [x] Present on Home, About, Work, Contact pages

#### Philosophy/Mission/Standard Carousel
- [x] BigStatement now rotates through 3 statements automatically
- [x] "Our Philosophy" → "Our Mission" → "Our Standard"
- [x] Navigation dots for manual switching
- [x] Floating particle animations in background

#### Email Capture in Popup
- [x] AssholesPopup now has 3-step flow
- [x] Step 1: Values presentation with "Hell Yeah" button
- [x] Step 2: Email capture form with community stats
- [x] Step 3: Success confirmation with checkmark

#### Work Page Infographics
- [x] New WorkInfographics component with "Numbers That Matter"
- [x] 4 animated stat cards ($50M+, 340%, 500K+, 1000+)
- [x] Achievement badges (SXSW, Coachella, Polaroid, 50+ Brands)
- [x] Rotating orbital animation in background

#### 3 New Services Added
- [x] **AI Content Generator** (AI Automations category) - $799-$2,999/mo
- [x] **AI Analytics Dashboard** (AI Automations category) - $1,500-$10,000 setup
- [x] **Business Plan Creation** (Brand Strategy category) - $3,500-$15,000

#### Dynamic Service Hero Backgrounds
- [x] ServiceHeroCanvas with 6 unique animation styles:
  - `flow` - Flowing marble effect (Brand Strategy)
  - `network` - Neural network particles (AI Automations)
  - `burst` - Creative burst effect (Brand Identity)
  - `matrix` - Digital matrix falling characters (Digital Experience)
  - `waves` - Creative waves (Content Production)
  - `pulse` - Growth pulse rings (Growth Marketing)
- [x] Mouse-tracking glow effect on all variants

#### Dynamic CTA Components
- [x] DynamicCTA component with 6 animation variants:
  - `home` - Particles + Orbits
  - `about` - Waves
  - `work` - Grid
  - `services` - Pulse
  - `contact` - Glow
  - `blog` - Lines
- [x] All pages now use unique CTA animations

### ✅ Previously Completed

#### Phase 1: Core Pages - Dark Marble Theme
- [x] Homepage with animated marble canvas background
- [x] Hero section with gradient text animations
- [x] Services overview with interactive cards
- [x] Work/Case studies section with hover effects
- [x] Stats section with animated counters
- [x] Testimonials carousel
- [x] Transformation section (Before/After comparison)
- [x] Service Bundle Section (toggleable pricing calculator)
- [x] Funny Infographic (With Ukiyo vs Without Ukiyo)

#### Phase 2: All Site Pages - Dark Theme Migration
- [x] About page with team members, culture code, accomplishments
- [x] Work page with filterable project grid
- [x] Blog page with category browsing
- [x] Blog category landing pages
- [x] Services page with 6 category cards (now 15 services total)
- [x] All Service detail pages with 3-tier pricing + FAQs
- [x] Contact page with form and contact information
- [x] Navbar and Footer (dark theme)

### File Structure
```
/app/frontend/src/
├── components/
│   ├── common/
│   │   └── DynamicCTA.jsx          # NEW - Page-specific CTA animations
│   ├── layout/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   └── PageTransition.jsx
│   └── ui/ (shadcn components)
├── data/
│   ├── mock.js
│   ├── serviceDetails.js           # UPDATED - 15 services now
│   └── useCaseData.js
├── pages/
│   ├── Home/
│   │   ├── HomePage.jsx
│   │   ├── HeroSection.jsx
│   │   ├── TrustedBySection.jsx    # NEW - Enhanced brand showcase
│   │   ├── BigStatement.jsx        # UPDATED - Carousel
│   │   ├── ServicesSection.jsx
│   │   ├── ServiceBundleSection.jsx
│   │   ├── FunnyInfographic.jsx
│   │   ├── AssholesPopup.jsx       # UPDATED - Email capture
│   │   └── ...
│   ├── About/AboutPage.jsx         # UPDATED - TrustedBy + DynamicCTA
│   ├── Work/
│   │   ├── WorkPage.jsx            # UPDATED - Infographics + TrustedBy
│   │   └── WorkInfographics.jsx    # NEW - Stats section
│   ├── Services/
│   │   ├── ServicesPage.jsx
│   │   ├── ServicesCategoryGrid.jsx # UPDATED - 15 services
│   │   └── details/
│   │       ├── ServiceDetailPage.jsx # UPDATED - Dynamic hero
│   │       ├── ServiceHeroCanvas.jsx # NEW - Animated backgrounds
│   │       └── UseCasesSection4D.jsx
│   └── Contact/ContactPage.jsx      # UPDATED - TrustedBy
├── App.js
└── index.css
```

## Current Services (15 Total)

### Brand Strategy (3)
1. Company Agent Builder - $5,000+
2. Partnership & Collaboration Engine - $3,500+
3. **Business Plan Creation** - $3,500-$15,000 (NEW)

### AI Automations (3)
1. AI Revenue Concierge Chatbot - $2,500+
2. **AI Content Generator** - $799-$2,999/mo (NEW)
3. **AI Analytics Dashboard** - $1,500-$10,000 (NEW)

### Brand Identity (1)
- Graphic Design & Brand Identity - $8,000+

### Digital Experience (2)
- Website & Web Development - $15,000+
- Mobile & App Development - $25,000+

### Content Production (3)
- Monthly Content Calendar - $2,000+
- Pinterest SEO Services - $1,500+
- SEO Blog Services - $3,000+

### Growth Marketing (3)
- Klaviyo Flows Services - $3,500+
- Paid Ads Creative System - $4,000+
- Virtual Assistance & Admin - $1,500+

## P0: Upcoming Tasks
1. **Site-Wide Content Polish**
   - Replace placeholder/repetitive content with unique, compelling copy
   - Enhance each page with more "trippie" scroll-triggered animations
   - Source and integrate unique, high-quality icons and visual assets

## P1: Future Tasks  
1. **Backend Integration**
   - FastAPI backend setup
   - MongoDB database integration
   - Replace mock data with API calls
   - Contact form + email capture submission to backend
   - Blog CMS functionality

2. **Additional Enhancements**
   - Blog article detail pages
   - Work/Case study detail pages
   - Search functionality
   - Newsletter integration (connect email capture to service)

## Test Reports
- `/app/test_reports/iteration_9.json` - New features (100% PASS - 12 tests)
- `/app/test_reports/iteration_8.json` - Dark marble theme (100% PASS)
- `/app/test_reports/iteration_7.json` - White theme + features (100% PASS)

## Important Notes
- **ALL DATA IS MOCKED** - No backend exists yet
- Services, pricing, blog articles, team members, and case studies are all hardcoded
- Email capture in popup stores nothing - needs backend integration
- The `babel-metadata-plugin.js` error can occur with large components - solution is to refactor into smaller child components
