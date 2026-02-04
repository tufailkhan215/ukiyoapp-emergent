# Ukiyo Productions - Website Redesign PRD

## Original Problem Statement
The user wants to redesign their brand website, `ukiyoprod.com`, to achieve a premium, highly animated design inspired by `wearemotto.com`. The user has very high expectations, requesting a "$200k-level design" with a "black and white marble lava lamp vibe" and unique, scroll-triggered animations.

## Tech Stack
- **Frontend:** React, React Router DOM
- **Styling:** TailwindCSS with CSS variables for dynamic theming
- **Animation:** Framer Motion + Canvas API for dynamic backgrounds
- **Architecture:** Frontend-only (all data is MOCKED in local `.js` files)
- **No Backend Yet** - FastAPI + MongoDB integration is planned for future phases

## Current State (Updated: Feb 4, 2026)

### ✅ COMPLETED - This Session

#### Footer & Navigation Fixes
- [x] **Footer visible on ALL pages** - Fixed z-index issues
  - Added `z-50` to Footer component
  - Fixed MarbleCanvas `z-0` in Work and About pages (was overlaying footer)
  - CTA section conditionally hidden on pages with their own CTAs
- [x] **Mobile Navigation Dropdowns**
  - Services dropdown with 6 subcategories
  - Shop dropdown with Membership Overview + 4 categories
  - Chevron indicators for expandable menus
  - Smooth expand/collapse animations

#### 1. Enhanced Tech Stack Section (NEW)
- [x] Larger, more prominent tool badges
- [x] Hover animations with glow effects and floating particles
- [x] Animated underline on hover
- [x] "(POWERED BY)" section header with "Tech Stack" title
- [x] Rotating decorative border ring in background

#### 2. Modal X Button Fix (BUG FIX)
- [x] X button now works correctly on Use Case modals
- [x] Added `data-testid="modal-close-btn"` for testing
- [x] Escape key support to close modal
- [x] Improved visibility with hover states

#### 3. Varied Infographic Designs (NEW)
- [x] Different visual styles per service category:
  - **Gradient style**: company-agent-builder, monthly-content-calendar, ai-content-generator
  - **Glassmorphism style**: ai-revenue-concierge, pinterest-seo, ai-analytics-dashboard
  - **Minimal style**: partnership-collaboration, web-development, seo-blog
  - **Cards style**: klaviyo-flows
  - **Neon style**: mobile-app-development, paid-ads-creative
  - **Artistic style**: graphic-design, virtual-assistance

#### 4. Use Cases Section Repositioned
- [x] Moved from bottom to second position (after Stats, before Infographics)
- [x] Better user flow - see real-world applications earlier in the page

#### 5. Enhanced Shop Category Pages (NEW)
- [x] **Automation Templates** (`/shop/automation-templates`)
  - Blue/cyan gradient theme
  - "AUTOMATION TEMPLATES" hero
  - Badges: Instant Setup, Lifetime Access, 5-Star Rated
  - Product cards with hover glow and Add to Cart button
  
- [x] **Courses** (`/shop/courses`)
  - Purple/pink gradient theme
  - "LEARN. BUILD. GROW." hero
  - Play button overlay on course cards
  - Free course badge in green
  
- [x] **AI Agents** (`/shop/ai-agents`)
  - Green/emerald theme with neural network pattern
  - "AI AGENTS READY TO DEPLOY" hero
  - Pulsing "Always Online" indicator
  - Agent cards with status indicator and Deploy button
  
- [x] **Shopify Sections** (`/shop/shopify-sections`)
  - Amber/orange theme with grid pattern
  - "SHOPIFY SECTIONS" hero
  - Compact grid layout for sections
  - Quick preview overlay on hover

#### 6. Enhanced Membership Landing Page
- [x] Animated stat cards with hover scale effect
- [x] Background decorative rotating rings
- [x] Category cards with animated gradient borders
- [x] Pricing cards with highlight glow on popular plan
- [x] Collapsible FAQ with smooth animations
- [x] All "View All" links animate arrow on hover
- [x] Product cards show "Included in membership" hint on hover

### ✅ Previously Completed (From Previous Sessions)

- All 18 service landing pages with infographics
- Homepage with premium dark design
- Work/Case Studies pages
- Gallery page
- About page
- Contact page
- Dynamic CTA components
- Service Hero Canvas backgrounds
- Trusted By Industry Leaders section

## Service Page Structure (Updated Order)

1. **Hero Section** - Dynamic canvas background
2. **Stats Section** - 4 key metrics
3. **Use Cases Section** - Interactive cards with modal (MOVED UP)
4. **Infographics** - Pain Points, Solutions, Tech Stack, Timeline
5. **Impact Statement** - Key messaging
6. **Description** - Overview
7. **What's Included** - Features list
8. **Process** - How we work
9. **Testimonial** - Client quote
10. **FAQs** - Accordion style
11. **Related Services** - Cross-sell
12. **CTA** - Dynamic call to action

## File Structure
```
/app/frontend/src/
├── components/
│   ├── common/
│   │   ├── DynamicCTA.jsx
│   │   └── ServiceInfographics.jsx    # Enhanced with variants & animated tech stack
│   ├── layout/
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   └── ui/ (shadcn components)
├── data/
│   ├── mock.js
│   ├── serviceDetails.js
│   ├── serviceInfographicsData.js
│   ├── caseStudiesData.js
│   └── membershipData.js
├── pages/
│   ├── Home/
│   ├── Gallery/
│   ├── Membership/
│   │   ├── MembershipPage.jsx         # Enhanced with animations
│   │   └── MembershipSuccessPage.jsx
│   ├── Shop/
│   │   └── ShopCategoryPage.jsx       # Unique themed landing pages
│   ├── Work/
│   │   └── CaseStudyDetailPage.jsx
│   └── Services/
│       └── details/
│           ├── ServiceDetailPage.jsx  # Use Cases moved to 2nd position
│           ├── UseCasesSection4D.jsx  # X button fixed
│           └── ServiceHeroCanvas.jsx
└── App.js
```

## Animation Philosophy
- **Editorial and deliberate** - Not constant motion
- **Scroll-triggered reveals** - Content arrives, doesn't dance
- **Hover interactions communicate affordance** - Clear visual feedback
- **Micro-interactions on no-hover** - Subtle ambient animations
- **Hover animations** - Scale, translate, glow effects

## P0: Next Priority Tasks
1. **Shopify Sections Data** - Add complete product data for 80+ sections
2. **Backend Integration** - FastAPI + MongoDB to replace mock data
3. **Payment Integration** - Stripe for membership subscriptions

## P1: Future Tasks
1. Blog article detail pages
2. Newsletter integration
3. Search functionality
4. User authentication
5. Admin dashboard for content management

## Test Reports
- `/app/test_reports/iteration_12.json` - UI Enhancements (100% PASS - 10 tests)
- `/app/test_reports/iteration_11.json` - Service infographics (100% PASS - 9 tests)
- `/app/test_reports/iteration_10.json` - Content migration (100% PASS - 11 tests)

## Important Notes
- **ALL DATA IS MOCKED** - No backend exists yet
- Services, pricing, products, and case studies are all hardcoded in local JS files
- The `babel-metadata-plugin.js` has a known stack overflow issue - solved by using small isolated components
- Preview URL: https://editorial-motion-1.preview.emergentagent.com
