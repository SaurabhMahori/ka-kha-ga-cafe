# Ka Kha Ga Cafe Website

> **Exclusively Pure Veg** — A world-class premium vegetarian cafe website for Ka Kha Ga Cafe, Noida.

## Tech Stack

| Layer | Technology |
|---|---|
| **Frontend Framework** | React 19 + TypeScript |
| **Build Tool** | Vite 7 |
| **Styling** | Tailwind CSS v4 |
| **Animation** | Framer Motion |
| **UI Components** | shadcn/ui (Radix UI primitives) |
| **Forms** | React Hook Form + Zod |
| **Routing** | Wouter |
| **Fonts** | Playfair Display + Manrope (Google Fonts) |
| **Backend** | None — fully static frontend |
| **Database** | None |

## Project Structure

```
ka-kha-ga-cafe/
├── public/
│   ├── images/               # AI-generated cafe & food photography
│   │   ├── hero.png
│   │   ├── experience-1.png
│   │   ├── experience-2.png
│   │   ├── experience-3.png
│   │   ├── menu-1.png
│   │   ├── menu-2.png
│   │   ├── menu-3.png
│   │   ├── gallery-1.png
│   │   ├── atmosphere.png
│   │   └── cta-bg.png
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── ui/               # shadcn/ui base components
│   │   ├── Navbar.tsx         # Sticky glassmorphic nav with mobile menu
│   │   ├── Hero.tsx           # Full-screen cinematic hero
│   │   ├── TrustBar.tsx       # Animated trust metrics strip
│   │   ├── Experience.tsx     # Signature experience section
│   │   ├── MenuCategories.tsx # 9 menu category cards
│   │   ├── WhyUs.tsx          # Why people love Ka Kha Ga
│   │   ├── Gallery.tsx        # Masonry photo gallery
│   │   ├── Instagram.tsx      # Instagram showcase section
│   │   ├── Reviews.tsx        # Auto-scroll testimonial carousel
│   │   ├── Atmosphere.tsx     # Cinematic atmosphere section
│   │   ├── Location.tsx       # Google Maps + contact details
│   │   ├── Reservation.tsx    # Reservation form with validation
│   │   ├── CTASection.tsx     # Final CTA section
│   │   ├── Footer.tsx         # Premium footer
│   │   └── FloatingButtons.tsx # WhatsApp + Call floating buttons
│   ├── hooks/
│   │   ├── use-toast.ts
│   │   └── use-mobile.tsx
│   ├── lib/
│   │   └── utils.ts
│   ├── pages/
│   │   ├── Home.tsx
│   │   └── not-found.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css              # Tailwind + brand theme CSS vars
├── components.json            # shadcn/ui config
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── .env.example
└── .gitignore
```

## Brand Colors

| Name | Hex | Usage |
|---|---|---|
| Deep Forest Green | `#173F35` | Primary — backgrounds, nav |
| Warm Cream | `#F8F3E9` | Secondary — text areas, cards |
| Muted Gold | `#C7A36A` | Accent — highlights, CTAs |
| Rich Charcoal | `#232323` | Text — body copy |

## Installation & Development

### Prerequisites
- Node.js 18+ (recommended: Node.js 20+)
- npm, yarn, or pnpm

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Type check

```bash
npm run typecheck
```

### Production build

```bash
npm run build
```

Builds to the `dist/` folder. The build is minified and ready for static hosting.

### Preview production build locally

```bash
npm run preview
```

## Deployment

### Deploy to Vercel (Recommended)

1. Push the project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) and import the repository.
3. Vercel auto-detects Vite — no extra configuration needed.
4. Click **Deploy**.

Or use the Vercel CLI:

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm run build
# Then drag and drop the dist/ folder to netlify.com/drop
```

Or use the Netlify CLI:

```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Deploy to GitHub Pages

Add `"homepage": "https://<username>.github.io/<repo>"` to `package.json`, then:

```bash
npm run build
# Deploy the dist/ folder using gh-pages or GitHub Actions
```

## Environment Variables

This is a **fully static frontend app** — no environment variables are required.

See `.env.example` for optional overrides.

## Features

- Full-screen cinematic hero with AI-generated cafe photography
- Glassmorphic sticky navigation with smooth scroll
- Animated trust metrics (357+ reviews, 4.7 rating)
- Signature experience editorial section
- 9 menu category cards with hover effects
- Masonry photo gallery
- Instagram showcase section
- Auto-scrolling testimonial carousel (Embla Carousel)
- Google Maps location embed
- Reservation form with Zod validation + toast notifications
- WhatsApp floating button + Call Now pill
- Fully responsive — mobile-first
- Framer Motion scroll-reveal animations throughout

## Contact

- **Phone:** +91 9818114833
- **Address:** PK-01, Sector 122, Noida, Uttar Pradesh 201316
- **Instagram:** [@kakhagacafe](https://www.instagram.com/kakhagacafe/)
