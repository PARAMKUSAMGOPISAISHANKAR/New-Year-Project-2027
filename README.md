<div align="center">

<!-- Animated Wave Banner -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0d0722,50:7928ca,100:ff007f&height=210&section=header&text=New%20Year%202027&fontSize=64&fontColor=ffffff&animation=fadeIn&fontAlignY=38&desc=Ultimate%20Interactive%20Celebration%20Experience&descAlignY=60&descSize=20" width="100%" alt="New Year 2027 Banner" />

<!-- Animated Typing Subtitle -->
<a href="#features">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=20&duration=3000&pause=1000&color=FFE066&center=true&vCenter=true&width=700&lines=Dec+31%2C+2026+%E2%86%92+Jan+1%2C+2027+Live+Countdown;7+Interactive+Firework+Styles+%2B+Canvas+%26+mo.js;5+Dynamic+Themes+%E2%80%A2+Web+Audio+Synth+%E2%80%A2+3D+Glassmorphism;2027+Goals+Tracker+%E2%80%A2+Greeting+Cards+%E2%80%A2+Memories+Gallery" alt="Animated Feature Highlights" />
</a>

<br/>

<!-- Tech Stack Badges -->
![HTML5](https://img.shields.io/badge/HTML5-Semantic-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-Glassmorphism-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Modular_ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![mo.js](https://img.shields.io/badge/mo.js-Motion_Graphics-FF007F?style=for-the-badge)
![Web Audio API](https://img.shields.io/badge/Web_Audio_API-Synth_BGM_%26_SFX-00F0FF?style=for-the-badge)
![Zero Build](https://img.shields.io/badge/Build-Zero_Dependencies-2EA44F?style=for-the-badge)

</div>

---

## 📖 Table of Contents

- [✨ Overview](#-overview)
- [🏗️ Architecture & Data Flow](#️-architecture--data-flow)
- [📁 Project Structure](#-project-structure)
- [🚀 Key Features](#-key-features)
- [⌨️ Keyboard Shortcuts](#️-keyboard-shortcuts)
- [🎨 Themes](#-themes)
- [⚡ Quick Start & Commands](#-quick-start--commands)
- [💾 Browser Storage (`localStorage`)](#-browser-storage-localstorage)

---

## ✨ Overview

**New Year 2027 — Ultimate Interactive Celebration Experience** is a zero-build, browser-native interactive web application celebrating the transition from **December 31, 2026** to **January 1, 2027**.

Built with **Semantic HTML5**, **3D iOS Glassmorphism CSS3**, **Canvas + `mo.js` pyrotechnics**, and **Web Audio API** sound synthesis, every interaction runs locally in the browser with `localStorage` persistence—no backend or external database required.

---

## 🏗️ Architecture & Data Flow

```mermaid
flowchart TD
    HTML["index1.html (Entry Point)"] --> CSS["CSS Layer"]
    HTML --> JS["JS Engine Layer"]

    subgraph CSS["Styling & Visual Atmosphere"]
        S1["style1.css (Foundation)"]
        C1["css/themes.css (5 Themes)"]
        C2["css/animations.css (Aurora, Moon, Clouds)"]
        C3["css/components.css (Glassmorphism UI)"]
        C4["css/responsive.css (Mobile & Tablet)"]
    end

    subgraph JS["Modular JavaScript Engines"]
        APP["app1.js (mo.js Title & Core Bursts)"]
        MAIN["js/main.js (Controller, Nav, Shortcuts, Toasts)"]
        FW["js/fireworks.js (7 Styles + Canvas Physics)"]
        CD["js/countdown.js (Jan 1, 2027 Timer & Morph)"]
        AU["js/audio.js (Web Audio BGM & SFX)"]
        EF["js/effects.js (Stars, Cosmic Particles, Confetti)"]
        TH["js/themes.js (Theme Switcher + Persistence)"]
        GR["js/greeting.js (Card Generator + PNG Export)"]
        RS["js/resolutions.js (2027 Goals Tracker)"]
        GL["js/gallery.js (Memories Upload + Lightbox)"]
    end

    MAIN --> FW
    MAIN --> CD
    MAIN --> AU
    MAIN --> EF
    MAIN --> TH
    MAIN --> GR
    MAIN --> RS
    MAIN --> GL
```

---

## 📁 Project Structure

```text
New Year Project(2027)/
├── index1.html              # Main single-page application (7 interactive sections + modals)
├── style1.css               # Foundation hero, stars, and mountain SVG styles
├── app1.js                  # Preserved mo.js underline & burst animations
├── start-website.bat        # Windows one-click browser launcher
├── package-lock.json        # Project metadata stub (no npm install required)
├── README.md                # Project documentation
├── css/
│   ├── animations.css       # Aurora shimmer, drifting clouds, moon glow, EQ bars
│   ├── components.css       # Glass cards, countdown grid, gallery, control panel
│   ├── responsive.css       # Responsive breakpoints for mobile & tablet viewports
│   └── themes.css           # CSS custom properties for 5 visual themes
└── js/
    ├── main.js              # App bootstrapper, scroll spy, toasts, keyboard shortcuts
    ├── fireworks.js         # 7 firework styles, click-to-launch, auto-fire intensity
    ├── countdown.js         # Local-timezone Jan 1, 2027 countdown & midnight preview
    ├── audio.js             # Procedural Web Audio API music & firework SFX
    ├── effects.js           # Starfield, cosmic particles, and confetti cannon
    ├── themes.js            # Live theme switching & fireworks style harmonization
    ├── greeting.js          # Custom greeting card builder, copy, share & PNG export
    ├── resolutions.js       # Categorized 2027 goal tracker with progress bar
    └── gallery.js           # Drag-and-drop photo gallery, SVG presets & lightbox
```

---

## 🚀 Key Features

| Section | Module | Highlights |
| :--- | :--- | :--- |
| **1. Hero Landing** | `index1.html`, `app1.js`, `style1.css` | Animated `mo.js` title, glowing moon, drifting SVG clouds, layered mountain silhouettes, and quick-action CTAs. |
| **2. Live Countdown** | `js/countdown.js` | Real-time countdown to **January 1, 2027 (00:00:00)**, `2026 → 2027` morph animation, and **Preview Midnight Celebration** trigger. |
| **3. Pyrotechnics Lab** | `js/fireworks.js` | **7 Firework Styles** (*Traditional, Golden Cascades, Heart-Shaped, Star-Shaped, Circular Blast, Multi-Stage Show, Grand Finale*), click-anywhere bursts, and `Low / Medium / High` auto-fire intensity. |
| **4. 2027 Dreams** | `js/resolutions.js` | Add, filter (`Career`, `Projects`, `Health`, `Travel`, `Personal`), complete, and track goals with a live percentage progress bar. |
| **5. Greeting Cards** | `js/greeting.js` | Live animated greeting card preview with preset wishes, **Copy**, **Share**, and **Download PNG** export. |
| **6. Memories Gallery** | `js/gallery.js` | Drag-and-drop local image uploads, festive SVG presets, fullscreen lightbox modal, download, and delete controls. |
| **7. Control Center** | `js/main.js`, `js/audio.js`, `js/themes.js` | 3D iOS Glassmorphism panel for toggling stars/particles, playing procedural BGM with volume & equalizer bars, muting SFX, cycling themes, and fullscreen mode. |

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
| :---: | :--- |
| `Spacebar` | Launch a random firework |
| `1` – `7` | Launch a specific firework style (Traditional → Grand Finale) |
| `M` | Toggle Celebration Music (BGM) |
| `T` | Cycle through the 5 visual themes |
| `C` | Trigger Confetti Cannon |
| `F` | Toggle Fullscreen Mode |
| `?` | Open / Close Keyboard Shortcuts Cheat-sheet |

---

## 🎨 Themes

Switch themes live from the **Celebration Control Center** or press `T`:

1. **Purple Galaxy** *(Default)* — Deep cosmic purple with starry skies
2. **Royal Gold** — Black & luxurious gold with warm glows
3. **Neon Celebration** — Cyberpunk cyan, hot pink & neon pulses
4. **Midnight Sky** — Deep navy, moonlight & silhouetted mountains
5. **Golden Sunrise** — Warm dawn orange & golden horizons

---

## ⚡ Quick Start & Commands

No installation or build step is required. Run from the project root (`e:\Web Development Projects\New Year Project(2027)`):

### Option 1: Local Python Server *(Recommended — fast, zero downloads)*
```cmd
cd /d "e:\Web Development Projects\New Year Project(2027)"
python -m http.server 5500 --bind 127.0.0.1
```
Open in your browser: **`http://127.0.0.1:5500/index1.html`**

### Option 2: Direct Windows Launcher
```cmd
.\start-website.bat
```

### Option 3: Node.js Static Server
```cmd
cd /d "e:\Web Development Projects\New Year Project(2027)"
npx http-server -p 5500 -o /index1.html
```

---

## 💾 Browser Storage (`localStorage`)

All user data stays private in your browser:
- `ny2027_theme` — Selected visual theme ID
- `ny2027_memories` — Uploaded photos and preset gallery items

---

<div align="center">

<!-- Animated Wave Footer -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:ff007f,50:7928ca,100:0d0722&height=120&section=footer" width="100%" alt="New Year 2027 Footer" />

</div>
