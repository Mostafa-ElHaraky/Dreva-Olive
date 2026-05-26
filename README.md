# DREVA – Premium Extra Virgin Olive Oil (Presentation Website)

[![Next.js](https://img.shields.io/badge/Next.js-16.2.2-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.x-06B6D4)](https://tailwindcss.com/)

A modern, elegant brand presentation website for DREVA, a premium extra virgin olive oil brand with four generations of family tradition since 1924. This is a **static front-end website** designed to showcase the brand's heritage, product collections, and values.

> **Note:** This is a presentation/brochure website only. No e-commerce functionality, payment integration, or backend is implemented. Visitors cannot make purchases directly from the site.

---

## About the Project

DREVA is a **static brand presentation website** that tells the story of a family-owned olive oil business spanning over 100 years. The website serves as a digital catalog and brand experience, showcasing:

- Brand history and family legacy
- Product collections (Robust and Mild olive oils)
- Production process and values
- Customer testimonials
- Recipe inspiration

### Purpose

- 📖 **Brand Storytelling** – Share the family history since 1890
- 🫒 **Product Showcase** – Display olive oil collections visually
- 📱 **Digital Presence** – Establish brand identity online
- 📞 **Lead Generation** – Provide contact information for inquiries

---

## Features

### Pages

| Page | Description |
|------|-------------|
| **Home** | Hero section, brand philosophy, featured products, testimonials, recipes |
| **Shop** | Product catalog display (visual only – no checkout) |
| **Our Story** | Interactive timeline, family history, values, production process |

### Key Components

- Responsive navigation with mobile menu
- Hero section with video background
- Product cards (display only)
- Customer testimonials carousel
- Recipe showcase
- Interactive timeline (Our Story page)
- Contact information with WhatsApp link
- Footer with quick links

---

## Tech Stack

| Category | Technology |
|----------|------------|
| **Framework** | Next.js 16.2.2 |
| **Language** | TypeScript |
| **Styling** | TailwindCSS |
| **Icons** | Lucide React |
| **Images** | Next.js Image Optimization |
| **Backend** | None (static frontend only) |
| **Database** | None |
| **Payments** | None |

---

## Project Structure

```
dreva/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Homepage
│   │   ├── shop/
│   │   │   └── page.tsx        # Products page (static)
│   │   ├── story/
│   │   │   └── page.tsx        # Our Story page
│   │   └── globals.css         # Global styles
│   ├── components/
│   │   ├── Footer.tsx          # Site footer
│   │   ├── Navbar.tsx          # Navigation bar
│   │   └── ui/                 # UI components
│   └── lib/
│       └── utils.ts            # Helper functions
├── public/
│   ├── Asset.png               # Brand assets
│   ├── video.mp4               # Hero background video
│   └── images/                 # Product images
└── config files...
```

---

## Installation & Setup

### Prerequisites

- Node.js 18.x or higher

### Install and Run

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

---

## Pages Content

### Home Page (`/`)

- Hero section with video background and call-to-action buttons
- "Our Philosophy" – Brand values and production approach
- Featured products (Robust and Mild olive oils)
- Customer testimonials
- Recipe inspiration cards
- Footer with contact information

### Shop Page (`/shop`)

- Visual product catalog
- Product cards showing: image, name, description, acidity (≤ 0.3%), price starting point
- **Note:** No shopping cart, no checkout, no payment functionality

### Our Story Page (`/story`)

- Interactive timeline (1890–Today)
- Family values (Passion, Excellence, Sustainability, Family)
- Production process (Hand Picking → Transport → Cold Pressing → Bottling)
- Founder information (Brahim Boussoffara)

---

## Contact & Lead Generation

The website includes contact information for business inquiries:

- 📍 **Location:** Mahdia, Tunisia
- 💬 **WhatsApp:** +216 95 297 649
- ✉️ **Email:** fatimid.trade@gmail.com

Customers interested in purchasing must contact the company directly via WhatsApp or email.

---

## Current Limitations

| Limitation | Description |
|------------|-------------|
| ❌ No E-commerce | Cannot add products to cart or checkout |
| ❌ No Payment Gateway | No payment processing |
| ❌ No Backend | No database, no API, no user accounts |
| ❌ No CMS | Products are hardcoded in components |
| ❌ No Order Management | Cannot place or track orders |
| ✅ Pure Frontend | Static presentation only |

---

## Future Development Ideas

If you want to extend this into a full e-commerce website, consider:

- [ ] Add headless CMS (Sanity, Contentful) for product management
- [ ] Implement shopping cart with Zustand/Redux
- [ ] Integrate payment gateway (Stripe, PayPal)
- [ ] Add backend API (Node.js, Django, or Supabase)
- [ ] Create order management system
- [ ] Add user authentication
- [ ] Implement multilingual support (English/French/Arabic)
- [ ] Add SEO optimization (metadata, sitemap, robots.txt)

---

## Screenshots

> The website features:
> - Modern, elegant olive oil brand aesthetic
> - Responsive design for mobile, tablet, and desktop
> - Video hero background
> - Product showcase
> - Family story timeline

---

## License

This is a presentation/brochure website project.

All rights reserved © DREVA

---

## Contact

For business inquiries about the actual olive oil products:

- **WhatsApp:** +216 95 297 649
- **Email:** fatimid.trade@gmail.com
- **Location:** Mahdia, Tunisia

---

## Author

Developed as a brand presentation website for DREVA Olive Oil.
```

Now this accurately represents what the project actually is – a static brand presentation website without any backend or e-commerce functionality!
