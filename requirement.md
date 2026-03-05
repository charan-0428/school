# Portfolio Website — Requirements Document

## Project Overview

A modern, high-performance single-page portfolio website for a professional software services company. The site communicates expertise in DevOps, Web Development, and Backend/Enterprise engineering to potential clients, driving inbound leads via a contact form.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion |
| Icons | Lucide React |
| Form Handling | React Hook Form + Zod |
| Email Delivery | Resend (or Nodemailer via Server Action) |
| Language | TypeScript |

---

## Design System

### Theme
- **Style:** Dark, professional SaaS-style
- **Mood:** Confident, technical, enterprise-grade

### Color Palette

| Token | Value | Usage |
|---|---|---|
| Background | `#020817` (slate-950) | Page background |
| Surface | `#0f172a` (slate-900) | Cards, sections |
| Surface Muted | `#1e293b` (slate-800) | Borders, dividers |
| Accent Primary | `#3b82f6` (blue-500) / Electric Blue | CTAs, highlights |
| Accent Secondary | `#10b981` (emerald-500) | Tags, badges |
| Text Primary | `#f8fafc` (slate-50) | Headings |
| Text Muted | `#94a3b8` (slate-400) | Body, labels |

### Typography
- **Font:** Inter (Google Fonts)
- **Scale:** Tailwind defaults (text-sm → text-7xl)
- **Headings:** font-bold or font-extrabold, tracking-tight

### Motion Principles
- Entrance animations: fade-in + slide-up on scroll (Framer Motion `whileInView`)
- Hover states: subtle scale / glow transitions
- Stagger children on grid sections
- Reduced-motion respected via `prefers-reduced-motion`

---

## Site Architecture

### File Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout (fonts, metadata)
│   ├── page.tsx                # Single page — renders all sections
│   └── api/
│       └── contact/
│           └── route.ts        # Server Action / API route for email
├── components/
│   ├── layout/
│   │   └── Navbar.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Services.tsx        # "What We Do" — 3-column team cards
│   │   ├── Expertise.tsx       # Tech stack bento box / icon cloud
│   │   └── Contact.tsx
│   └── ui/
│       ├── GlassCard.tsx
│       ├── AnimatedSection.tsx
│       └── TechBadge.tsx
├── lib/
│   └── validations/
│       └── contact.ts          # Zod schema
└── public/
    └── assets/                 # Logos, OG image
```

---

## Section Specifications

### 1. Navbar

- **Behavior:** Sticky, `position: fixed`, full-width
- **Style:** Glassmorphism — `backdrop-blur-md`, semi-transparent background, subtle bottom border
- **Links:** About · Services · Expertise · Contact (smooth scroll anchors)
- **Logo:** Company name or SVG mark on the left
- **CTA:** "Get a Quote" button (primary accent) — scrolls to Contact
- **Mobile:** Hamburger menu with slide-down drawer

---

### 2. Hero Section

- **Layout:** Full-viewport height (`min-h-screen`), centered content
- **Headline:** Bold, large (`text-5xl` → `text-7xl`), gradient text
  - Example: *"We Build the Software That Drives Digital Transformation"*
- **Sub-headline:** 1–2 lines of value proposition text (muted color)
- **CTA Buttons:**
  - Primary: **"Get a Quote"** → scrolls to Contact
  - Secondary: **"See Our Work"** → scrolls to Services (ghost/outline style)
- **Background:** Animated gradient mesh or subtle particle/grid effect
- **Animation:** Headline words animate in sequentially (Framer Motion stagger)

---

### 3. About Us Section

**Anchor:** `#about`

- **Layout:** 2-column on desktop (text left, visual/stats right), stacked on mobile
- **Narrative Content:**
  > We are a software engineering consultancy that bridges the gap between complex business problems and scalable, production-grade solutions. From cloud infrastructure to mobile-first experiences, we partner with startups and enterprises to ship software that lasts.
- **Stats Row (3 items):**
  - `50+ Projects Delivered`
  - `12+ Technologies`
  - `5 Years of Engineering`
- **Animation:** Stats count up on scroll entry

---

### 4. What We Do — Core Teams

**Anchor:** `#services`

- **Layout:** 3-column grid (responsive: 1 col mobile → 3 col desktop)
- **Card Style:** Glass card with top-border accent color per team

#### Card 1 — DevOps & Cloud
- **Icon:** `Cloud` (Lucide)
- **Accent:** Electric Blue
- **Description:** Infrastructure as Code, CI/CD pipeline automation, and Cloud Native architecture on GCP and beyond.
- **Tags:** `Terraform` · `Docker` · `Kubernetes` · `GCP` · `GitHub Actions`

#### Card 2 — Web Development
- **Icon:** `Monitor` (Lucide)
- **Accent:** Emerald
- **Description:** High-performance, SEO-friendly web applications built with modern frameworks and a focus on Core Web Vitals.
- **Tags:** `React` · `Next.js` · `Angular` · `TypeScript` · `Node.js`

#### Card 3 — App Development
- **Icon:** `Smartphone` (Lucide)
- **Accent:** Violet
- **Description:** Native and cross-platform mobile experiences that deliver on performance, usability, and platform guidelines.
- **Tags:** `React Native` · `Flutter` · `iOS` · `Android`

---

### 5. Technical Expertise — The Stack

**Anchor:** `#expertise`

- **Layout:** "Bento Box" grid — asymmetric tile sizes, not a plain list
- **Style:** Each tile is a glass card with the tech logo/icon + name + category badge

#### Technology Grouping

| Team | Technologies |
|---|---|
| **DevOps** | GCP · CI/CD Pipelines · Message Brokers (Kafka/RabbitMQ) · Docker · Terraform |
| **Web & Frontend** | React · Angular · Next.js · TypeScript · JavaScript |
| **Backend & Enterprise** | Java (Spring Boot) · .NET · Python · Node.js · SQL |

#### Interaction
- Hover on a tile: subtle glow + scale up
- Optional: Clicking a category badge filters visible tiles (client-side toggle)
- Mobile: 2-column grid

---

### 6. Contact Section

**Anchor:** `#contact`

- **Layout:** 2-column on desktop — left side: contact info / headline; right side: form
- **Headline:** *"Let's Build Something Together"*

#### Form Fields

| Field | Type | Validation |
|---|---|---|
| Full Name | `text` | Required, min 2 chars |
| Email Address | `email` | Required, valid email format |
| Service Type | `select` | Required — options: DevOps & Cloud / Web Development / App Development / Other |
| Message | `textarea` | Required, min 20 chars |

#### Form Behavior
- Library: **React Hook Form** + **Zod** schema validation
- Inline error messages per field on blur/submit
- Submit button shows loading spinner during submission
- On success: inline success message ("Thanks! We'll be in touch within 24 hours.")
- On error: inline error message ("Something went wrong. Please try again.")

#### Backend (Email Delivery)
- **Route:** `POST /api/contact`
- **Method:** Next.js Route Handler (App Router)
- **Service:** Resend SDK (preferred) or Nodemailer with SMTP
- **Behavior:**
  - Receives form payload
  - Validates server-side with same Zod schema
  - Sends a formatted HTML email to the owner's inbox
  - Email address configured via environment variable `CONTACT_EMAIL`
  - Returns `{ success: true }` or `{ error: "..." }`
- **Security:** Rate limiting header check, honeypot field on form

---

## Responsiveness

| Breakpoint | Behavior |
|---|---|
| `< 640px` (mobile) | Single column layouts, hamburger nav, reduced font sizes |
| `640px–1024px` (tablet) | 2-column grids where applicable |
| `> 1024px` (desktop) | Full layouts as specified above |

---

## Performance & SEO

- Next.js `<Image>` for all images (WebP, lazy-loaded)
- `next/font` for zero-layout-shift font loading
- Semantic HTML (`<header>`, `<main>`, `<section>`, `<footer>`)
- `metadata` export in `layout.tsx` for OG tags, description, title
- Target: **Lighthouse score ≥ 90** across all categories
- `robots.txt` and `sitemap.xml` via Next.js config

---

## Environment Variables

```env
# .env.local
RESEND_API_KEY=re_xxxxxxxxxxxx
CONTACT_EMAIL=hello@yourcompany.com
```

---

## Dependencies

```json
{
  "dependencies": {
    "next": "^15.0.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "framer-motion": "^11.0.0",
    "react-hook-form": "^7.0.0",
    "zod": "^3.0.0",
    "@hookform/resolvers": "^3.0.0",
    "lucide-react": "^0.400.0",
    "resend": "^3.0.0",
    "clsx": "^2.0.0",
    "tailwind-merge": "^2.0.0"
  },
  "devDependencies": {
    "typescript": "^5.0.0",
    "@types/node": "^20.0.0",
    "@types/react": "^19.0.0",
    "tailwindcss": "^4.0.0",
    "@tailwindcss/typography": "^0.5.0",
    "eslint": "^9.0.0",
    "eslint-config-next": "^15.0.0"
  }
}
```

---

## Deliverables Checklist

- [ ] Next.js 15 project scaffolded with App Router and TypeScript
- [ ] Tailwind CSS v4 configured with custom color tokens
- [ ] Sticky glassmorphism Navbar with mobile hamburger
- [ ] Hero section with animated headline and dual CTAs
- [ ] About Us section with animated stat counters
- [ ] Services section with 3 glassmorphism team cards
- [ ] Expertise Bento Box with all 14+ technologies
- [ ] Contact form with React Hook Form + Zod validation
- [ ] `/api/contact` route handler using Resend
- [ ] Full mobile responsiveness across all sections
- [ ] Framer Motion scroll-triggered entrance animations
- [ ] SEO metadata and OG tags
- [ ] Environment variable setup documented
- [ ] Lighthouse ≥ 90 target verified

---

## Out of Scope (v1)

- CMS / blog
- Authentication
- Dashboard or client portal
- Payment integration
- Multi-language (i18n)
