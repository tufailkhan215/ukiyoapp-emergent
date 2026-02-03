# Ukiyo Productions - Premium Brand Website

## Project Overview
A premium, high-end brand website for Ukiyo Productions - a creative branding and content activation agency. The design features a unique "black and white marble lava lamp" aesthetic with dynamic, scroll-triggered animations inspired by wearemotto.com.

## Tech Stack
- **Frontend:** React 18 with React Router DOM
- **Styling:** TailwindCSS
- **Animations:** Framer Motion
- **Build Tool:** Create React App
- **Backend (planned):** FastAPI
- **Database (planned):** MongoDB

## Current State: Frontend-Only (Mock Data)

### Service Categories (6)
1. **Brand Strategy** - Company Agent Builder, Partnership & Collaboration Engine
2. **AI Automations** - AI Revenue Concierge Chatbot
3. **Brand Identity** - Graphic Design & Brand Identity
4. **Digital Experience** - Website & Web Development, Mobile & App Development
5. **Content Production** - Monthly Content Calendar, Pinterest SEO Services, SEO Blog Services
6. **Growth Marketing** - Klaviyo Flows Services, Paid Ads Creative System, Virtual Assistance

### Implemented Pages

#### Home Page (`/`)
- HeroSection with animated canvas marble/lava lamp effect
- MarqueeLogos - infinite scrolling brand logos
- BigStatement - large quote section
- **TransformationSection** - Alex Hormozi-style Before/After comparison with 3 client case studies (E-Commerce, SaaS, Local Service) showing revenue growth, leads, conversion, work hours
- ServicesSection - 6 service preview cards
- **ValueStackSection** - Value stack with 6 services and interactive ROI Calculator
- WorkSection - case study showcase
- StatsSection - 4 animated counters
- TestimonialsSection - carousel with 4 testimonials
- **GuaranteeSection** - Risk reversal with 4 guarantees (Money-Back, Unlimited Revisions, On-Time, Results) + 90-Day Iron-Clad badge
- **LeadMagnetSection** - $991 Value Resource Pack opt-in with 3 bonuses and email form
- **UrgencySection** - Scarcity with "3 Spots Left", countdown timer, and CTA
- AboutSection - company intro

#### Services Page (`/services`)
- ServicesHero - animated canvas background
- ServicesIntro - two-column layout
- ServicesCategoryGrid - 6 categories with 12 service links
- ProgramsSection - 3 engagement models
- ProcessSection - 4-step timeline

#### Service Detail Pages (12 pages)
Each service has a dedicated landing page at `/services/:serviceId`:

**Brand Strategy:**
- `/services/company-agent-builder` - Company Agent Builder
- `/services/partnership-collaboration` - Partnership & Collaboration Engine

**AI Automations:**
- `/services/ai-revenue-concierge` - AI Revenue Concierge Chatbot

**Brand Identity:**
- `/services/graphic-design` - Graphic Design & Brand Identity

**Digital Experience:**
- `/services/web-development` - Website & Web Development
- `/services/mobile-app-development` - Mobile & App Development

**Content Production:**
- `/services/monthly-content-calendar` - Monthly Content Calendar
- `/services/pinterest-seo` - Pinterest SEO Services
- `/services/seo-blog` - SEO Blog Services

**Growth Marketing:**
- `/services/klaviyo-flows` - Klaviyo Flows Services
- `/services/paid-ads-creative` - Paid Ads Creative System
- `/services/virtual-assistance` - Virtual Assistance & Admin Support

**Each Service Detail Page Includes:**
- HeroSection with canvas animation, category badge, title, CTAs
- StatsSection with 4 metric cards (e.g., "35% Conversion Lift", "$2.4M Revenue Driven")
- ImpactStatement - centered quote highlighting approach
- DescriptionSection - overview and detailed description
- **What's Included Section** - 8-10 deliverables with checkmarks
- FeaturesSection - 6 feature cards with checkmarks
- ProcessSection - 6-step delivery timeline
- **3-Tier Pricing Section** - Essential/Professional/Enterprise with features and "Most Popular" badge
- TestimonialSection - client quote with image
- **4D Interactive Use Cases** - 8 clickable cards with popup modals showing title, description, benefits, results, CTA
- **FAQs Section** - 6 expandable accordion questions with answers
- **Related Services Section** - 3 linked service cards
- CTASection - final call-to-action with booking link

#### Other Pages
- Work Page (`/work`) - Case study showcase
- About Page (`/about`) - Team and company story
- Blog Page (`/blog`) - Blog posts
- Contact Page (`/contact`) - Contact form

### Navigation
- Fixed navbar with logo, navigation links, CTA button
- **Services Mega Dropdown** - Shows all 12 services under 6 categories on hover
- Mobile hamburger menu

## Design System

### Colors
- Primary: Black (#000000)
- Text: White (#FFFFFF)
- Gradients: White to gray for emphasis text
- Borders: White at 5-10% opacity
- Backgrounds: White at 1-5% opacity

### Animations
- Canvas-based marble/lava lamp effect (radial gradients)
- Framer Motion whileInView scroll triggers
- Staggered card reveals
- Number counter animations
- Carousel transitions

## Data Structure
All data is mocked in:
- `/app/frontend/src/data/mock.js` - General site content
- `/app/frontend/src/data/serviceDetails.js` - All 12 service details

## Known Constraints
- Babel plugin (`visual-edits/babel-metadata-plugin.js`) causes stack overflow with complex JSX
- Solution: Use explicit JSX instead of `.map()` loops in animated components

## Completed (December 2025)
- [x] Multi-page React application with routing
- [x] Home page with all sections and animations
- [x] **Alex Hormozi Revenue Sections**: Transformation, Value Stack, Guarantee, Lead Magnet, Urgency
- [x] Services page with category grid
- [x] **12 Service Detail Pages** with full content
- [x] **Services Mega Dropdown** in navbar
- [x] Work/Activation page with case studies and portfolio
- [x] **Enhanced About page** with team, accomplishments, culture, stats
- [x] **Enhanced Blog page** with 4 category cards
- [x] Contact page
- [x] Responsive navbar with mobile menu
- [x] Footer with CTA and link columns
- [x] Marble lava lamp canvas animation
- [x] All pages tested (100% pass rate)

## Future Tasks (Backlog)
- [ ] Backend API integration (FastAPI)
- [ ] MongoDB database setup
- [ ] CMS for content management
- [ ] Contact form backend
- [ ] Individual case study detail pages
- [ ] Blog post detail pages
- [ ] SEO optimization
- [ ] Analytics integration

## File Structure
```
/app/frontend/src/
├── App.js                          # Main routing
├── index.css                       # Global styles
├── components/
│   ├── layout/                     # Navbar, Footer, PageTransition
│   └── ui/                         # Shadcn UI components
├── data/
│   ├── mock.js                     # General mock data
│   └── serviceDetails.js           # 12 service definitions
└── pages/
    ├── Home/                       # 8 section components
    ├── Services/
    │   ├── ServicesPage.jsx
    │   ├── ServicesHero.jsx
    │   ├── ServicesIntro.jsx
    │   ├── ServicesCategoryGrid.jsx
    │   ├── ProgramsSection.jsx
    │   ├── ProcessSection.jsx
    │   └── details/
    │       └── ServiceDetailPage.jsx  # Dynamic detail page
    ├── Work/
    ├── About/
    ├── Blog/
    └── Contact/
```

## Preview URL
https://trippie-web-revamp.preview.emergentagent.com

## Test Reports
- `/app/test_reports/iteration_1.json` - Initial Home/Services test (PASS)
- `/app/test_reports/iteration_2.json` - v2 design test (PASS)
- `/app/test_reports/iteration_3.json` - Full 12 Service pages (100% PASS)
- `/app/test_reports/iteration_4.json` - Alex Hormozi sections (100% PASS - 13 tests)
- `/app/test_reports/iteration_5.json` - 4D Interactive Use Cases (100% PASS - 11+ tests)
