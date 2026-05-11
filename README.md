# Shreyash Pandey · 3D Portfolio

A heavily animated, 3D-driven portfolio built with **React + Vite + Three.js + Framer Motion + Tailwind**.

> **Color theme:** Sunset Coral 🪸 + Amber Gold ✨ + Mint Teal 🌿 on deep charcoal — deliberately uncommon (no blues, no violets).

## ✨ What's inside
- A **cute 3D mascot ("Ember")** — a friendly glowing blob with cursor-tracking eyes (built procedurally with React-Three-Fiber, no external 3D model needed).
- 1100-particle 3D field with the brand palette.
- **3D loader** with a spinning torus knot.
- Fully **glassmorphic + neon-edge** UI with smooth Framer Motion entrances.
- **Custom glowing cursor** (lerp-followed ring + dot, mix-blend-screen).
- **Tilted 3D project cards** with mouse-tracked spotlight.
- **Floating 3D skill icons** (icosahedrons) on a horizontal arc.
- Auto-rendered **Resume section** parsed from `src/utils/data.js`.
- Animated typing effect, scroll cues, parallax background blobs, grain texture.
- Fully responsive, mobile-friendly.
- Performance-aware: chunked vendor bundles, `prefers-reduced-motion` respected.

## 📁 Folder structure
```
shreyash-portfolio/
├─ index.html
├─ package.json
├─ vite.config.js
├─ tailwind.config.js
├─ postcss.config.js
├─ public/
│  ├─ favicon.svg
│  ├─ avatar.jpg              ← drop your photo here
│  └─ Shreyash_Pandey_Resume.pdf  ← drop your PDF here
└─ src/
   ├─ main.jsx
   ├─ App.jsx
   ├─ styles/index.css
   ├─ hooks/useMouse.js
   ├─ utils/data.js           ← single source of truth for resume content
   ├─ components/
   │  ├─ Navbar.jsx
   │  ├─ CursorGlow.jsx
   │  ├─ Loader.jsx
   │  ├─ ParticleField.jsx
   │  ├─ Mascot.jsx           ← the cute 3D creature
   │  ├─ HeroScene.jsx
   │  ├─ TypingText.jsx
   │  └─ SectionHeading.jsx
   └─ sections/
      ├─ Hero.jsx
      ├─ About.jsx
      ├─ Skills.jsx
      ├─ Projects.jsx
      ├─ Experience.jsx
      ├─ Resume.jsx
      └─ Contact.jsx
```

## 🚀 Run locally
```bash
npm install
npm run dev
```
Open http://localhost:5173

## 📦 Build
```bash
npm run build
npm run preview
```

## ☁️ Deploy

### Vercel (recommended)
1. Push to GitHub.
2. Import the repo on https://vercel.com/new.
3. Framework preset: **Vite**. Build command: `npm run build`. Output: `dist`. Hit **Deploy**.

### Netlify
1. `npm run build`
2. Drag-and-drop the `dist/` folder onto https://app.netlify.com/drop, or connect the repo and use:
   - Build command: `npm run build`
   - Publish directory: `dist`

## 🖼️ Adding your assets
- Replace `public/avatar.jpg` with your photo (square works best).
- Drop your PDF as `public/Shreyash_Pandey_Resume.pdf` so the **Download Resume** button works.
- All resume text lives in `src/utils/data.js` — edit there, the whole site updates.

## 🎛️ Customization tips
- **Color theme** lives in `tailwind.config.js` and `src/styles/index.css` (CSS vars).
- **Mascot personality** (eyes, blush, antenna): `src/components/Mascot.jsx`.
- **Particle count / palette**: `src/components/ParticleField.jsx`.
- **Skill icons in 3D**: `src/utils/data.js → skillIcons`.

## ⚡ Performance notes
- `dpr={[1, 1.8]}` caps device pixel ratio so retina laptops don't melt.
- Three/Drei/Framer chunked into separate vendor bundles via Vite config.
- `prefers-reduced-motion` disables all animations for accessibility.
- All canvases unmount cleanly when navigating away.

— Built end-to-end with care. Have fun!
