# agency.ai

A modern, responsive single-page digital agency landing page built with **React**, **Vite**, and **Tailwind CSS v4**. Designed around a clean editorial layout with generous whitespace, custom typography, subtle ambient glows, and full **Light / Dark mode** support.

---

## Features

- **Light & Dark Mode**: Persistent theme switching (`localStorage`) in the navigation bar with dedicated light/dark brand assets, adaptive surfaces, and high-contrast typography.
- **Responsive Layout**: Desktop-first `1440 px` composition that adapts cleanly across tablet and mobile viewports, including a collapsible mobile navigation drawer.
- **Complete Agency Sections**:
  - **Header & Navigation**: Brand wordmark, section links (`Home`, `Services`, `Our work`, `Testimonial`), theme toggle, and `Connect` CTA.
  - **Hero**: Trust badge (`Trusted by 10k+ people`), gradient-accented display headline, supporting copy, ambient background glow, and rounded hero showcase image.
  - **Trusted Companies**: Full-color partner wordmarks (`Coinbase`, `Google`, `Rakuten`, `Microsoft`, `Airbnb`, `Zoom`) with monochrome adaptation in dark mode.
  - **Services**: 2×2 service grid (`Advertising`, `Content marketing` with a blue-to-magenta gradient border, `Content writing`, and `Social media`).
  - **Portfolio**: Three-column showcase (`Mobile app marketing`, `Dashboard management`, `Fitness app promotion`).
  - **Team**: Eight-member team grid with circular headshots and role labels.
  - **Contact**: Validated contact form (`Your name`, `Email id`, `Message`) with inline submission feedback.
  - **Footer**: Two-column footer with navigation links, newsletter subscription form, copyright notice, and social links.

---

## Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite 8](https://vite.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`)
- **Typography**: Google Fonts — `Manrope`, `Outfit`, and `DM Sans`
- **Linting**: [ESLint](https://eslint.org/)

---

## Project Structure

```text
Agenci.AI/
├── index.html                  # HTML entry point & Google Fonts
├── package.json                # Dependencies and npm scripts
├── vite.config.js              # Vite + React + Tailwind CSS configuration
└── src/
    ├── App.jsx                 # Root layout & theme state management
    ├── index.css               # Tailwind v4 import & dark mode variant
    ├── main.jsx                # React DOM entry point
    ├── assets/
    │   ├── assets.js           # Exported images, icons, logos, and team data
    │   └── ...                 # SVGs and PNGs for hero, services, work, and brands
    └── components/
        ├── Navbar.jsx          # Header, navigation, mobile drawer & theme toggle
        ├── Hero.jsx            # Hero headline, trust pill & showcase image
        ├── TrustedCompanies.jsx# Partner logo strip
        ├── Services.jsx        # 2x2 services grid
        ├── Portfolio.jsx       # Latest work showcase
        ├── Team.jsx            # Team member cards
        ├── Contact.jsx         # Contact form
        └── Footer.jsx          # Newsletter signup, links & social icons
```

---

## Getting Started

### Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm**

### Installation

```bash
git clone https://github.com/Abdullah-Mohammed-ENG/Agency.ai.git
cd Agency.ai
npm install
```

### Development

Start the local Vite development server:

```bash
npm run dev
```

### Production Build

Build the optimized production bundle to `dist/`:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

### Linting

```bash
npm run lint
```

---

## License

Copyright 2025 © agency.ai — All Rights Reserved.
