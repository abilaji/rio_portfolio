# Rio Abilaji — Portfolio Landing Page

UI/UX Designer portfolio built with Next.js 14 (App Router) + Tailwind CSS.

## 🚀 Quick Setup

### 1. Prerequisites
- Node.js 18+ 
- npm or yarn

### 2. Install & Run

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production

```bash
npm run build
npm start
```

---

## ☁️ Deploy to Vercel

### Option A: Via Vercel CLI (Fastest)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy (follow prompts)
vercel

# Deploy to production
vercel --prod
```

### Option B: Via GitHub + Vercel Dashboard

1. Push this project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and click **"New Project"**
3. Import your GitHub repository
4. Vercel auto-detects Next.js — click **Deploy**
5. Done! Your site is live in ~60 seconds

---

## 📁 Project Structure

```
rio-portfolio/
├── src/
│   └── app/
│       ├── components/
│       │   ├── Navbar.jsx       # Sticky navbar with blur on scroll
│       │   ├── Hero.jsx         # Hero with floating cards
│       │   ├── About.jsx        # About + tools + highlight cards
│       │   ├── Portfolio.jsx    # 2-col project grid with hover
│       │   ├── CTA.jsx          # Gradient CTA banner
│       │   ├── Contact.jsx      # Contact form + info
│       │   └── Footer.jsx       # Footer with nav + copyright
│       ├── globals.css          # Global styles + custom utilities
│       ├── layout.js            # Root layout + fonts (Syne + DM Sans)
│       └── page.js              # Main page assembly
├── tailwind.config.js           # Custom theme (colors, fonts, animations)
├── postcss.config.js
├── next.config.js
└── package.json
```

---

## 🎨 Customization

### Change personal info
- **Name / email / phone**: Edit `Contact.jsx` and `Footer.jsx`
- **Hero headline**: Edit `Hero.jsx`
- **About bio**: Edit `About.jsx`
- **Projects**: Edit the `projects` array in `Portfolio.jsx`

### Change colors
Edit `tailwind.config.js` under `theme.extend.colors`:
```js
accent: '#4f9cf9',       // Main blue
'accent-2': '#a78bfa',   // Purple
'accent-3': '#34d399',   // Green
bg: '#080c14',           // Background
```

### Add your real profile photo
In `Hero.jsx`, replace the placeholder div with:
```jsx
<Image src="/your-photo.jpg" alt="Rio Abilaji" fill className="object-cover" />
```
Place the image in the `public/` folder.

### Add real project screenshots
In `Portfolio.jsx`, replace the placeholder gradient div in `ProjectCard` with:
```jsx
<Image src={project.image} alt={project.title} fill className="object-cover" />
```
And add an `image` field to each project in the `projects` array.

---

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Fonts**: Syne (display) + DM Sans (body) + DM Mono — via next/font/google
- **Animations**: Pure CSS / Tailwind keyframes
- **Deployment**: Vercel (recommended)
