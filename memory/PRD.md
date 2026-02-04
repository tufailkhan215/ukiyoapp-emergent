# Ukiyo Productions - Website Redesign PRD

## Original Problem Statement
The user wants to redesign their brand website, `ukiyoprod.com`, to achieve a premium, highly animated design inspired by `wearemotto.com`. The user has very high expectations, requesting a "$200k-level design" with a "black and white marble lava lamp vibe" and unique, scroll-triggered animations for each section.

## Tech Stack
- **Frontend:** React, React Router DOM
- **Styling:** TailwindCSS with CSS variables for dynamic theming
- **Animation:** Framer Motion + Canvas API for dynamic backgrounds
- **Architecture:** Frontend-only (all data is MOCKED in local `.js` files)
- **No Backend Yet** - FastAPI + MongoDB integration is planned for future phases

## Current State (Updated: Feb 4, 2026)

### ✅ COMPLETED - Latest Session (Content Migration)

#### Membership System
- [x] **Membership Landing Page** (`/membership`)
  - 3 pricing tiers: Monthly $100, Quarterly $350, Annual $1200
  - Value proposition section (Unlimited Downloads, Instant Access, New Releases, Community)
  - Library preview with 4 category cards
- [x] **Membership Success Page** (`/membership/success`)
  - Purchase confirmation with success icon
  - Next steps cards (Download Assets, Join Community, Get Support)
  - Navigation buttons (Browse Library, Return Home)

#### Shop Category Pages
- [x] **Automation Templates** (`/shop/automation-templates`) - 8 templates at $99 each
- [x] **Courses** (`/shop/courses`) - 11 courses, Free-$49
- [x] **AI Agents** (`/shop/ai-agents`) - 10 agents at $99 each
- [x] Product cards with images, pricing, descriptions, feature lists

#### Brand Gallery Page
- [x] **Gallery** (`/gallery`) - Brand activations showcase
- [x] Grid layout with 12+ brand partner images
- [x] Category badges (Brand Showcase, Travel & Experience)
- [x] Hover effects with brand name overlays

#### Case Study Detail Pages
- [x] **Dynamic route** (`/work/:caseStudyId`)
- [x] Full-height hero with background image
- [x] Challenge & Solution sections
- [x] Project gallery grid
- [x] Works with existing case studies (resiklo, lexus-lab, etc.)

#### Navigation Updates
- [x] Navbar: Added Gallery, Shop (points to /membership) links
- [x] Footer: Added Gallery, Membership links
- [x] All internal navigation working correctly

### ✅ Previously Completed (Prior Sessions)

#### Enhanced "Trusted By Industry Leaders" Section
- [x] Animated brand card grid (POLAROID, SXSW, COACHELLA, WANDRD, ADIDAS, APPLE, SPOTIFY, NIKE)
- [x] Dual-direction animated marquee with text strokes
- [x] Present on Home, About, Work, Contact pages

#### Philosophy/Mission/Standard Carousel
- [x] BigStatement rotates through 3 statements automatically
- [x] Navigation dots for manual switching

#### Email Capture in Popup
- [x] AssholesPopup with 3-step flow (Values → Email → Success)

#### Work Page Infographics
- [x] WorkInfographics component with animated stats
- [x] Achievement badges (SXSW, Coachella, Polaroid, 50+ Brands)

#### 3 New Services Added
- [x] AI Content Generator, AI Analytics Dashboard, Business Plan Creation

#### Dynamic Service Hero Backgrounds
- [x] ServiceHeroCanvas with 6 unique animation styles

#### Dynamic CTA Components
- [x] DynamicCTA component with 6 animation variants

### File Structure
```
/app/frontend/src/
├── components/
│   ├── common/
│   │   └── DynamicCTA.jsx
│   ├── layout/
│   │   ├── Navbar.jsx              # UPDATED - Gallery, Shop links
│   │   └── Footer.jsx              # UPDATED - Gallery, Membership links
│   └── ui/ (shadcn components)
├── data/
│   ├── mock.js
│   ├── serviceDetails.js           # 15 services
│   ├── caseStudiesData.js          # Case studies + brand activations
│   └── membershipData.js           # NEW - Membership plans, shop products
├── pages/
│   ├── Home/
│   │   ├── HomePage.jsx
│   │   ├── TrustedBySection.jsx
│   │   ├── BigStatement.jsx
│   │   └── AssholesPopup.jsx
│   ├── Gallery/
│   │   └── GalleryPage.jsx         # NEW - Brand activations
│   ├── Membership/
│   │   ├── MembershipPage.jsx      # NEW - Pricing page
│   │   └── MembershipSuccessPage.jsx # NEW - Success page
│   ├── Shop/
│   │   └── ShopCategoryPage.jsx    # NEW - Dynamic category pages
│   ├── Work/
│   │   ├── WorkPage.jsx
│   │   └── CaseStudyDetailPage.jsx # NEW - Dynamic detail pages
│   └── Services/
│       └── details/
│           ├── ServiceDetailPage.jsx
│           └── ServiceHeroCanvas.jsx
└── App.js                          # UPDATED - New routes
```

## Current Services (15 Total)

### Brand Strategy (3)
1. Company Agent Builder - $5,000+
2. Partnership & Collaboration Engine - $3,500+
3. Business Plan Creation - $3,500-$15,000

### AI Automations (3)
1. AI Revenue Concierge Chatbot - $2,500+
2. AI Content Generator - $799-$2,999/mo
3. AI Analytics Dashboard - $1,500-$10,000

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

## Membership Plans

| Plan | Price | Billing |
|------|-------|---------|
| Monthly | $100 | Per month |
| Quarterly | $350 | Every 3 months (Save $50) |
| Annual | $1,200 | Per year (Save $600) |

Includes: All Automation Templates, All Courses, All AI Agents, All Shopify Sections

## P0: Upcoming Tasks
1. **Shopify Sections Page** (`/shop/shopify-sections`)
   - Implement the Shopify sections category with filtering
   - Hero, CTA, Media, Collection, Content sections

2. **Enhanced Animations**
   - Add editorial scroll-based animations as requested
   - Gentle fade + vertical translate (8-24px max)
   - Mask reveals, staggered text lines
   - Content should "arrive, not dance"

## P1: Future Tasks
1. **Backend Integration**
   - FastAPI backend setup
   - MongoDB database integration
   - Replace mock data with API calls
   - Contact form + email capture submission
   - Membership/payment processing (Stripe)

2. **Additional Enhancements**
   - Blog article detail pages
   - Newsletter integration
   - Search functionality

## Test Reports
- `/app/test_reports/iteration_10.json` - Content migration (100% PASS - 11 tests)
- `/app/test_reports/iteration_9.json` - New features (100% PASS - 12 tests)
- `/app/test_reports/iteration_8.json` - Dark marble theme (100% PASS)

## Important Notes
- **ALL DATA IS MOCKED** - No backend exists yet
- Services, pricing, products, and case studies are all hardcoded in local JS files
- Email capture in popup stores nothing - needs backend integration
- The `babel-metadata-plugin.js` error can occur with large components - solution is to refactor into smaller child components
- Pages kept simple to avoid Babel plugin stack overflow errors
