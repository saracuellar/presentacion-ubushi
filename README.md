# Ubushi Wellness Dashboard - Marketing Site

Beautiful landing page showcasing the Wellness Analytics Dashboard for spa businesses.

## 🎯 What's Included

### Wellness Carousel Landing Page
**Port:** http://localhost:5173/

Fully optimized landing page featuring:
- Hero section with animated cards (GSAP)
- Sticky scroll cards for 6 key features
- Background video section
- Full pricing and CTA sections
- Clean modern design

**Tech Stack:** Vite, GSAP, Vanilla JS

**Optimizations Applied:**
- ✅ Images optimized (13.45MB saved, 82.9% reduction)
- ✅ All unused files removed
- ✅ Project size reduced significantly
- ✅ Ready for GitHub deployment

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Installation & Running

```bash
# Clone the repository
git clone https://github.com/[YOUR-USERNAME]/presentacion.git
cd presentacion

# Install and run
cd wellness-carousel
npm install
npm run dev
# Opens at http://localhost:5173/
```

---

## 📁 Project Structure

```
presentacion/
├── wellness-carousel/          # Main landing page (Vite + GSAP)
│   ├── index.html
│   ├── script.js              # All animations & logic
│   ├── styles.css             # All styling
│   ├── package.json
│   └── public/
│       ├── carousel/          # Hero carousel images (5 images, optimized)
│       ├── features/          # Feature card images (6 images, optimized)
│       ├── hero/              # Hero section images (optimized)
│       ├── wellness/          # Additional images (optimized)
│       └── background-video.mp4  # Background video (7.7MB)
│
├── .gitignore                 # Updated with optimization rules
├── README.md                  # This file
└── OPTIMIZE_VIDEO.md          # Video optimization guide
```

---

## 🎨 Customization Guide

### Changing Content

Edit `/wellness-carousel/index.html` and `/wellness-carousel/script.js`:
- Update hero card messages
- Modify feature descriptions
- Change pricing information

### Replacing Images

Place your optimized images in:
- `/wellness-carousel/public/carousel/` - Hero carousel (recommend 1920x1080)
- `/wellness-carousel/public/features/` - Feature cards (recommend 1200x800)
- `/wellness-carousel/public/hero/` - Hero section (recommend 800x600)

**Important:** Always optimize images before adding them. See `OPTIMIZE_VIDEO.md` for tools.

### Changing Colors

Both projects use clean black & white:
- Background: `#000` (black)
- Text: `#fff` (white)
- Cards: `#f9f9f9` (light gray)

Edit CSS/styling files to customize.

---

## 🔧 Tech Details

- **Build Tool:** Vite (super fast HMR)
- **Animations:** GSAP with ScrollTrigger
- **Bundle Size:** ~150KB (optimized)
- **Browser Support:** Modern browsers (ES6+)
- **Images:** Fully optimized (82.9% size reduction)
- **Video:** 7.7MB (see OPTIMIZE_VIDEO.md for further optimization)

---

## 📝 Content Overview

### Key Messages (from DECK.md)

Both sites highlight:
1. **Money Left on Table** - See exactly how much revenue is lost to empty slots
2. **Dynamic Pricing** - Charge what your time is worth based on demand
3. **Service Mix Optimizer** - Know which services make you money
4. **No-Show Tracker** - Stop losing $1,200/month to no-shows
5. **24/7 Self-Booking** - Customers book while you sleep
6. **Real Numbers** - Dollars lost and dollars gained, not vanity metrics

### Pricing Tiers

- **Standard ($5,000):** Booking system, analytics, reminders, custom site
- **Premium ($20,000):** Everything + online payments, deposits, tips, gift cards

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# If port 5173 is busy
lsof -ti:5173 | xargs kill -9

# If port 3003 is busy
lsof -ti:3003 | xargs kill -9
```

### Dependencies Won't Install
```bash
# Clear npm cache
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Page Won't Load
1. Check the terminal - server should say "ready" or "compiled"
2. Try hard refresh: Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows)
3. Check console for errors: Right-click → Inspect → Console

---

## 📦 Building for Production

```bash
cd wellness-carousel
npm run build
# Output: dist/ folder (fully optimized and ready to deploy)
```

---

## 🚀 Deployment

### Recommended Hosting

Best options for static site deployment:
- **Vercel** (free, automatic, recommended)
- **Netlify** (free, automatic)
- **GitHub Pages** (free)
- **Cloudflare Pages** (free, fast CDN)

### Quick Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd wellness-carousel
vercel
```

### Deploy to GitHub Pages

```bash
# Build the project
cd wellness-carousel
npm run build

# The dist/ folder is ready to deploy
# Push to GitHub and enable GitHub Pages on the repo settings
```

---

## 📧 Contact & Support

For questions about the wellness dashboard product:
- Check `/DECK.md` for full product details
- See `/strategic-docs/` for technical specs

---

## 🎯 Next Steps for Your Assistant

1. **Clone this repo**
2. **Install dependencies** for both projects
3. **Run both servers** to see them live
4. **Add real spa images** to replace placeholders
5. **Customize messaging** if needed
6. **Deploy to Vercel** when ready

---

Made with Claude Code for Ubushi Wellness Analytics 🌸
