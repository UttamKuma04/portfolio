# 🚀 Uttam Kumar — Portfolio Website

A premium, recruiter-focused portfolio website built with **React + Vite + TypeScript + Tailwind CSS**.

## ✨ Features

- 🌗 **Dark / Light Mode** — with localStorage persistence
- ⚡ **Framer Motion** — smooth page animations throughout
- 📱 **Mobile-First** — fully responsive on all devices
- 🎨 **Glassmorphism** — premium UI effects
- 📊 **Animated Skill Bars** — proficiency visualization
- 🔍 **Project Filtering** — filter by category
- 📜 **Scroll Progress Bar** — at the top of the page
- ⬆️ **Back-to-Top Button** — smooth scroll utility
- 🔄 **Loading Screen** — polished intro animation
- 🔗 **Smooth Scrolling Navigation**
- 🏷️ **SEO Optimized** — meta tags, Open Graph, Twitter Card

## 📋 Sections

1. **Hero** — Animated intro, typewriter, stats card, social links
2. **About** — Professional summary, education, career objective
3. **Skills** — Categorized skill pills + proficiency bars
4. **Experience** — Timeline-based work experience
5. **Projects** — Filterable project cards (PingBEAT, PharmaCare)
6. **Certifications** — Credential cards
7. **Achievements** — Highlighted accomplishments
8. **Resume** — Embedded PDF viewer + download button
9. **Contact** — Contact form + social links

## 🛠️ Tech Stack

| Category | Tech |
|----------|------|
| Framework | React 18 + Vite |
| Language | TypeScript |
| Styling | Tailwind CSS v3 |
| Animations | Framer Motion |
| Icons | React Icons |
| Fonts | Inter, Outfit, JetBrains Mono |
| Scrolling | React Scroll |

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or pnpm

### Installation

```bash
# Navigate to project directory
cd Portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## 📄 Adding Your Resume

Place your resume PDF in the `public` folder:

```
public/
  resume.pdf   ← Your resume goes here
```

## 🌐 Deployment

### Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow prompts:
# - Framework: Vite
# - Build command: npm run build
# - Output directory: dist
```

Or connect your GitHub repo at [vercel.com](https://vercel.com) for automatic deployments.

### Deploy to Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Build first
npm run build

# Deploy
netlify deploy --prod --dir=dist
```

Or drag-and-drop the `dist` folder at [app.netlify.com](https://app.netlify.com).

### netlify.toml (optional, for SPA routing)

```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

## 📁 Project Structure

```
src/
├── components/
│   ├── layout/        # Navbar, Footer
│   ├── sections/      # All page sections
│   └── ui/            # Reusable UI components
├── context/           # ThemeContext
├── data/              # resumeData.ts
├── hooks/             # Custom React hooks
├── types/             # TypeScript interfaces
├── App.tsx
├── main.tsx
└── index.css
```

## 🎨 Customization

All content is centralized in `src/data/resumeData.ts`. Edit this file to update:
- Personal info
- Skills
- Experience
- Projects
- Certifications
- Achievements

## 📞 Contact

- Email: Uttamraj5050@gmail.com
- GitHub: github.com/uttamkuma04
- LinkedIn: linkedin.com/in/uttam-kumar-ab5b78235/

---

Built with ❤️ by Uttam Kumar
