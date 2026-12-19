# Ritika Chawla — Personal Portfolio

Personal portfolio website of **Ritika Chawla** — Final-year B.Tech student in Artificial Intelligence & Data Science specializing in Data Analytics, Power BI, Machine Learning, Computer Vision, and Full-Stack AI Applications.

**Live Site:** https://ritika-chawla.vercel.app

---

## Features

- **Modern Static Architecture:** Built with Astro v7, Tailwind CSS v4, and TypeScript for fast load times and SEO.
- **Light & Dark Mode:** System-aware theme toggle with smooth transitions across all pages.
- **Custom Animations & Micro-Interactions:**
  - Top scroll progress bar
  - Ambient aurora gradient hero with fading dot grid
  - Rotating role pill and animated gradient heading
  - Infinite tech-stack marquee (pauses on hover)
  - Pointer-tracking spotlight hover cards with diagonal sheen
  - Die-cut cursor-following cat sticker (`CursorCat.astro`) that curls up to sleep when idle (desktop only, respects `prefers-reduced-motion`)
- **Printable Resume (`/resume`):** Full resume with a one-click **Print / Save as PDF** button and print-specific CSS that produces a clean layout without header, footer, or animations.
- **Working Contact Form (`/contact`):** Powered by [Formspree](https://formspree.io) with client-side validation, spam honeypot (`_gotcha`), timeout handling, inline feedback, and a pre-filled `mailto:` fallback.
- **Featured Projects Showcase:** 9 public GitHub projects linked directly to their repositories with optimized covers and real Power BI dashboard screenshots.

---

## Pages

| Route | Description |
| --- | --- |
| `/` | Homepage — Hero, About, Stats, Tech Marquee, Resume Timeline, Skills, 9 Featured Projects & CTA |
| `/about` | Focused profile summary and highlights |
| `/resume` | Full interactive & printable resume (Save as PDF) |
| `/contact` | Direct Formspree contact form & social links |

---

## Featured Projects

- **[Restaurant Analytics & Insights](https://github.com/Ritti902/Restaurant-analytics-insights)** — Python, SQL, Jupyter, Power BI
- **[Retail Sales Analytics](https://github.com/Ritti902/Retail-Sales-Analytics)** — Power BI, DAX, Python, SQL
- **[DreamScape AI](https://github.com/Ritti902/Dream-Scape-AI)** — Python, FastAPI, React, Diffusers
- **[SpendSync](https://github.com/Ritti902/SpendSync)** — TypeScript, React, Go Fiber, MongoDB, Redis, Docker
- **[Blood Donation Platform](https://github.com/Ritti902/Blood-Donation)** — TypeScript, React, Supabase, Leaflet
- **[Emotion Detection System](https://github.com/Ritti902/Emotion-Detection)** — Python, PyTorch, YOLOv8, OpenCV
- **[Smart Attendance System](https://github.com/Ritti902/Smart-attendance-)** — Python, Flask, OpenCV, SQLite
- **[Hand Gesture Recognition](https://github.com/Ritti902/Hand-Gesture)** — Python, OpenCV, MediaPipe, NumPy
- **[Deepfake Video Detection](https://github.com/Ritti902/Deepfake-Video-Detection)** — Python, CNN-LSTM, ResNet50, OpenCV

---

## Tech Stack

- **Framework:** [Astro v7](https://astro.build)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com)
- **Language:** TypeScript 5.9
- **Icons:** `astro-icon` (Tabler Icons)
- **Contact Form:** Formspree
- **Hosting:** Vercel

---

## Project Structure

```text
my-portfolio/
├── public/
│   ├── _headers
│   └── robots.txt
├── src/
│   ├── assets/
│   │   ├── favicons/
│   │   ├── images/           # Avatar and project cover assets
│   │   └── styles/           # Tailwind v4 theme & animations
│   ├── components/
│   │   ├── common/           # CursorCat, PortfolioMotion, Intersect, Image, Metadata
│   │   ├── ui/               # Form, Button, Headline, Timeline, WidgetWrapper
│   │   └── widgets/          # Hero, Header, Footer, Projects, Stats, Steps, Features3, CTA
│   ├── layouts/              # Layout.astro, PageLayout.astro
│   ├── pages/                # index, about, resume, contact, 404
│   ├── config.yaml           # Site URL, metadata, theme config
│   └── navigation.ts         # Header and footer navigation
├── vendor/integration/       # Config loader integration
├── astro.config.ts
├── eslint.config.js
├── package.json
├── package-lock.json
├── tsconfig.json
└── vercel.json
```

---

## Local Development

**Prerequisites:** Node.js `>= 22.22.3`

```bash
# 1. Clone the repository
git clone https://github.com/Ritti902/my-portfolio.git
cd my-portfolio

# 2. Install dependencies
npm install

# 3. Start local dev server
npm run dev
```

Open `http://localhost:4321` in your browser.

### Available Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start development server at `localhost:4321` |
| `npm run build` | Build static production site to `./dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run check:astro` | Run Astro & TypeScript diagnostics |
| `npm run check:eslint` | Lint source files with ESLint |

---

## Deployment

Deployed automatically as a static Astro site on **Vercel** (`vercel.json` specifies `"framework": "astro"`, `"buildCommand": "npm run build"`, and `"outputDirectory": "dist"`).

```bash
npx vercel --prod
```

---

## Contact

- **GitHub:** [@Ritti902](https://github.com/Ritti902)
- **Email:** ritikachawla2006@gmail.com
- **Portfolio:** https://ritika-chawla.vercel.app
- **Location:** Rajasthan, India

---

## License

MIT License — see [LICENSE.md](LICENSE.md) for details.
