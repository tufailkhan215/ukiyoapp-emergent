# Ukiyo Productions - Premium Brand Website

## Project Overview
A premium, high-end brand website for Ukiyo Productions - a creative branding and content activation agency. The design features a clean **WHITE** theme with elegant animations and a premium vibe.

## Tech Stack
- **Frontend:** React 18 with React Router DOM
- **Styling:** TailwindCSS
- **Animations:** Framer Motion
- **Build Tool:** Create React App
- **Backend (planned):** FastAPI
- **Database (planned):** MongoDB

## Current State: Frontend-Only (Mock Data)

### Theme: WHITE (Updated Feb 2026)
- Background: #fafafa (off-white)
- Text: Black with opacity variations
- Accents: Black buttons, gradients from black to gray
- Borders: Black at 5-10% opacity
- Cards: White with subtle shadows

### Service Categories (6)
1. **Brand Strategy** - Company Agent Builder, Partnership & Collaboration Engine
2. **AI Automations** - AI Revenue Concierge Chatbot
3. **Brand Identity** - Graphic Design & Brand Identity
4. **Digital Experience** - Website & Web Development, Mobile & App Development
5. **Content Production** - Monthly Content Calendar, Pinterest SEO Services, SEO Blog Services
6. **Growth Marketing** - Klaviyo Flows Services, Paid Ads Creative System, Virtual Assistance

### Implemented Pages

#### Home Page (`/`)
- HeroSection with animated canvas effect (subtle gray blobs on white)
- MarqueeLogos - infinite scrolling brand logos
- BigStatement - large quote section
- **TransformationSection** - Before/After comparison with 3 client case studies
- ServicesSection - 6 service preview cards
- **ServiceBundleSection (NEW)** - Toggleable service selector with scaling discounts:
  - 2 services = 20% off
  - 3 services = 35% off
  - 4 services = 50% off
  - 5 services = 60% off
  - 6 services = 70% off (max)
  - Interactive ROI Calculator
- **FunnyInfographic (NEW)** - "Businesses Are Playing With Themselves" comparison:
  - WITHOUT UKIYO: DIY Design Disasters, Money Left on Table, Mental Breakdowns, Caffeine Dependency
  - WITH UKIYO: 0 hrs wasted, +340% growth, 100% sanity, 1000+ hrs saved
- WorkSection - case study showcase
- StatsSection - 4 animated counters
- TestimonialsSection - carousel with 4 testimonials
- **GuaranteeSection** - Risk reversal with 4 guarantees
- **LeadMagnetSection** - $991 Value Resource Pack opt-in
- **UrgencySection** - Scarcity with countdown timer (dark section)
- AboutSection - company intro
- **AssholesPopup (NEW)** - "WE DON'T WORK WITH ASSHOLES" popup that appears at 70% scroll
  - Values: Respect everyone's time, Communicate openly, Pay on time, Trust the process
  - CTAs: "Hell Yeah, Let's Go!" and "I need to reconsider my life choices"

#### Blog Page (`/blog`)
- Blog hero section
- **4 Blog Category Cards** with full-page hero images:
  - Creative Spotlight
  - Tech & Products
  - Culinary Hub
  - Travel & Experiences
- Featured article section
- Recent articles grid
- Newsletter signup

#### Blog Category Landing Pages (NEW)
Each category has its own landing page at `/blog/category/:categoryId`:
- `/blog/category/creative-spotlight` - Artists, innovators, creatives
- `/blog/category/tech-products` - Latest gadgets, tech trends
- `/blog/category/culinary-hub` - Recipes, restaurant reviews, chef interviews
- `/blog/category/travel-experiences` - Destinations, adventures, cultural experiences

Each category page includes:
- Full-width hero image with title
- Category description
- Featured article
- 5 additional article cards

#### Services Page (`/services`)
- ServicesHero - animated canvas background (white theme)
- ServicesIntro - two-column layout
- ServicesCategoryGrid - 6 categories with 12 service links

#### Service Detail Pages (12 pages)
Each at `/services/:serviceId` with white theme styling

#### Other Pages
- Work Page (`/work`) - Case studies with filter tabs
- About Page (`/about`) - Team, accomplishments, culture
- Contact Page (`/contact`) - Contact form with info sidebar

### Navigation
- Fixed navbar with white/transparent background
- Services Mega Dropdown on hover
- Mobile hamburger menu with dark overlay

## Data Files
- `/app/frontend/src/data/mock.js` - General site content
- `/app/frontend/src/data/serviceDetails.js` - 12 service definitions
- `/app/frontend/src/data/useCaseData.js` - 4D Use Cases content

## File Structure
```
/app/frontend/src/
├── App.js
├── index.css                           # White theme CSS variables
├── components/
│   ├── layout/                         # Navbar, Footer (white theme)
│   └── ui/                             # Shadcn components
├── data/
│   ├── mock.js
│   ├── serviceDetails.js
│   └── useCaseData.js
└── pages/
    ├── Home/
    │   ├── HomePage.jsx
    │   ├── HeroSection.jsx
    │   ├── ServiceBundleSection.jsx    # NEW - Bundle pricing
    │   ├── FunnyInfographic.jsx        # NEW - Comparison infographic
    │   ├── AssholesPopup.jsx           # NEW - Scroll-triggered popup
    │   └── ... (other sections)
    ├── Blog/
    │   ├── BlogPage.jsx
    │   └── BlogCategoryPage.jsx        # NEW - Category landing pages
    ├── Services/
    ├── Work/
    ├── About/
    └── Contact/
```

## Completed (February 2026)
- [x] **WHITE theme redesign** - All pages updated
- [x] **Service Bundle Pricing** - Toggleable with 20-70% scaling discounts
- [x] **"We Don't Work With Assholes" Popup** - Scroll-triggered at 70%
- [x] **Funny Infographic** - Business comparison section
- [x] **4 Blog Category Landing Pages** - Full pages for each category
- [x] All pages tested (100% pass rate)

## Future Tasks (Backlog)
- [ ] Backend API integration (FastAPI)
- [ ] MongoDB database setup
- [ ] CMS for content management
- [ ] Contact form backend
- [ ] Individual blog post detail pages
- [ ] SEO optimization
- [ ] Analytics integration

## Preview URL
https://trippie-web-revamp.preview.emergentagent.com

## Test Reports
- `/app/test_reports/iteration_6.json` - 4D Use Cases validation (100% PASS)
- `/app/test_reports/iteration_7.json` - White theme + New features (100% PASS - 9 tests)
