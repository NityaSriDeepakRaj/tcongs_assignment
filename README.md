# Tcongs Infotech — Homepage Redesign

A modern, high-conversion single-page homepage redesign for **Tcongs Infotech** ([tcongsinfotech.com](https://tcongsinfotech.com/)), built as a senior UI/UX frontend internship assignment submission.

[![React 19](https://img.shields.io/badge/React-19.0-61DAFB?logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.0-38BDF8?logo=tailwindcss)](https://tailwindcss.com/)
[![Lucide Icons](https://img.shields.io/badge/Lucide_React-0.469-F59E0B?logo=lucide)](https://lucide.dev/)
[![Deployment](https://img.shields.io/badge/Deployment-Vercel_Ready-000000?logo=vercel)](https://vercel.com/)

---

## 🚀 Key Highlights & Design Philosophy

- **Single-Page Architecture (`/`)**: All 11 website sections live inside a single, seamless homepage with smooth-scrolling anchor navigation (`#home`, `#services`, `#why-tcongs`, `#solutions`, `#process`, `#about`, `#faq`, `#contact`).
- **100% Factual Accuracy**: All company credentials, core services, engineering processes, client FAQ answers, and headquarters information reflect the official Tcongs Infotech website without fabricated claims or generic AI filler.
- **Modern 2026 B2B Visual Identity**: Deep professional blue color palette, clean typography hierarchy (Inter), subtle CSS animations, custom visual mockups, and glassmorphism elements.
- **Fully Responsive & Accessible**: Designed and tested across 320px to 1920px viewports with mobile drawer navigation, keyboard accessibility (`aria-*` attributes), and reduced motion support.

---

## 🎨 Homepage Structure (11 Unified Sections)

| Section | Anchor ID | Key Features |
| :--- | :--- | :--- |
| **1. Navbar** | `#home` | Sticky glassmorphism header, active section scroll tracking, "Let's Talk" CTA, and mobile hamburger drawer. |
| **2. Hero** | `#home` | Value-focused headline, global reach badge, primary/secondary CTAs, and interactive digital ecosystem mockup. |
| **3. Trust Strip** | — | Horizontal pill bar highlighting specialized core service areas (*Web, Mobile, SaaS, E-Commerce, GEO*). |
| **4. Services** | `#services` | 6 factual service cards with tech stack badges (*React, Node, Flutter, Laravel*), Lucide icons, and micro-hover states. |
| **5. Why Choose Tcongs** | `#why-tcongs` | Asymmetric editorial layout with value proposition pillars and 8+ years expertise indicator. |
| **6. Solutions** | `#solutions` | Interactive tab switcher showcasing capabilities across Web, Mobile, E-Commerce, and Growth Marketing. |
| **7. Process** | `#process` | 6-step engineering methodology (*Discovery, Planning, Design, Development, Testing, Launch & Growth*) with horizontal node line (desktop) and vertical step line (mobile). |
| **8. About Tcongs** | `#about` | Compact company profile, tech stack pills, and Mumbai HQ operational footprint. |
| **9. FAQ** | `#faq` | Accessible accordion with smooth expand/collapse animations answering common client inquiries. |
| **10. Final CTA** | `#contact` | High-conversion card featuring a project inquiry form, submission feedback state, and direct contact options. |
| **11. Footer** | — | Factual 2026 copyright, Mumbai office info (`info@tcongsinfotech.com`, `+91 98920 87099`), navigation anchors, and social links. |

---

## 🛠️ Tech Stack

- **Frontend Framework**: [React 19](https://react.dev/)
- **Build Tool / Bundler**: [Vite 6](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Iconography**: [Lucide React](https://lucide.dev/)
- **Font**: Inter (Google Fonts)

---

## 📦 Project Structure

```text
tcongs_assignment/
├── public/
│   └── favicon.svg          # Custom SVG favicon
├── src/
│   ├── components/          # Homepage section components
│   │   ├── Navbar.jsx       # Sticky header & mobile drawer
│   │   ├── Hero.jsx         # Hero title & interactive mockup
│   │   ├── TrustStrip.jsx   # Specialization pills
│   │   ├── Services.jsx     # Service cards with tech tags
│   │   ├── WhyTcongs.jsx    # Value proposition editorial layout
│   │   ├── Solutions.jsx    # Interactive capability tabs
│   │   ├── Process.jsx      # 6-step methodology timeline
│   │   ├── About.jsx        # Company profile & strengths
│   │   ├── FAQ.jsx          # Accessible accordion
│   │   ├── CTA.jsx          # Inquiry form & contact card
│   │   └── Footer.jsx       # Footer links & headquarters info
│   ├── data/
│   │   └── content.js       # Factual dataset sourced from tcongsinfotech.com
│   ├── hooks/
│   │   └── useReveal.js     # IntersectionObserver reveal & scroll offset hook
│   ├── App.jsx              # Main single-page layout composer
│   ├── main.jsx             # Application entry point
│   └── index.css            # Global CSS design tokens & animations
├── index.html               # Semantic HTML head & meta tags
├── vercel.json              # Vercel deployment configuration
├── vite.config.js           # Vite configuration
└── package.json             # Dependencies & scripts
```

---

## 💻 Local Development Setup

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) (v18 or higher) installed on your machine.

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/NityaSriDeepakRaj/tcongs_assignment.git
   cd tcongs_assignment
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start the local development server:**

   ```bash
   npm run dev
   ```

4. **Open in browser:**

   Navigate to `http://localhost:5173` (or the port specified in terminal output).

---

## 🏗️ Production Build

To test the production build locally:

```bash
npm run build
npm run preview
```

The optimized static build outputs to the `dist/` directory.

---

## ☁️ Deployment on Vercel

This project is pre-configured for seamless zero-config deployment on Vercel:

1. Import the repository on [Vercel](https://vercel.com).
2. Framework Preset will auto-detect **Vite**.
3. Click **Deploy**.

---

## 📄 License & Attribution

Designed and developed for the **Tcongs Infotech** frontend internship assignment. All factual information sourced from [tcongsinfotech.com](https://tcongsinfotech.com/).
