# 🌌 EduNova — AI-Driven Gamified Science Education Platform

**▶ Live: https://edu-nova-dun.vercel.app** (no sign-in needed)

Learners pick a science world, watch short lesson videos and answer questions at set points in each one.

> **Prototype note:** the "Ask Nova" chat on the live site is a scripted demo. It gives the same prepared reply to every question and does not call an AI model.

EduNova is a premium, story-driven science learning platform designed for children aged 8–15. Built around three distinct narrative worlds—**PULSE (Biology)**, **FLUX (Chemistry)**, and **MOTION (Physics)**—EduNova replaces traditional textbook memorization with cinematic 3D visuals, video-quiz game hubs, and adaptive AI telemetry.

---

## ✨ Features

- **🎨 Near-Black Visual Aesthetic**: Styled with near-black (`#08080B`) stage architecture, Fraunces display typography, Space Grotesk UI, and per-world bioluminescent design tokens.
- **🔮 Live 3D Nova Shader Orb (`NovaOrb3D`)**: Interactive React Three Fiber GLSL Perlin noise vertex shader orb with adaptive fallback for reduced motion and low-power devices.
- **🕹️ 3 Interactive Science Video Quest Hubs**:
  - 🧬 **PULSE (Biology)**: 8-Unit Micro-Cell Expedition (Digestive, Nervous, Respiratory, Circulatory, Skeletal, Muscular, Immune, Excretory) with 31 timestamp video checkpoints.
  - 🧪 **FLUX (Chemistry)**: 5-Unit Virtual Lab Expedition (Lab Safety, Acids & Bases, Crystallization, Sublimation, Solutions) with 17 timestamp video checkpoints.
  - ⚡ **MOTION (Physics)**: 4-Unit Science City Expedition (Morning Fluid Dynamics, Commute Kinematics, Playground Kinetics, Home Thermodynamics) with 15 timestamp video checkpoints.
- **📺 Curriculum Video Browser**: Subject navigation bar for Biology, Chemistry, and Physics with topic takeaways, study guides, and lesson notes.
- **🤖 Nova AI Engine & Telemetry**: Adaptive learning telemetry, modality toggles (Visual/Audio/Interactive), and interactive mascot assistant (`nova-mascot.png`).
- **📊 Parent & Teacher Portal**: Concept mastery radar, quiz history logs, and COPPA/FERPA compliance badge.

---

## 🛠️ Technology Stack

- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) + Custom Glassmorphism Utilities
- **3D Graphics**: [Three.js](https://threejs.org/) & [React Three Fiber](https://r3f.docs.pmnd.rs/)
- **Animations & Smooth Scroll**: [GSAP ScrollTrigger](https://gsap.com/) & [Lenis](https://lenis.darkroom.engineering/)
- **State Management**: [Zustand](https://zustand-demo.pmnd.rs/)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18.17+ or v20+
- `npm` or `yarn` or `pnpm`

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/YOUR_USERNAME/edunova.git
   cd edunova
   ```

2. **Install dependencies**:
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📦 Production Build & Testing

To test the optimized production build locally:

```bash
# Typecheck
npx tsc --noEmit

# Production Build
npm run build

# Start Production Server
npm run start
```

---

## 🌐 One-Click Deployment to Vercel

EduNova is optimized for zero-config deployment on **Vercel**:

1. Push your code to a GitHub repository:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/edunova.git
   git branch -M main
   git push -u origin main
   ```

2. Go to [Vercel Dashboard](https://vercel.com/new).
3. Import your `edunova` repository.
4. Keep default build command (`npm run build`) and output directory (`.next`).
5. Click **Deploy**.

---

## 📄 License

EduNova is open-source under the [MIT License](LICENSE).
