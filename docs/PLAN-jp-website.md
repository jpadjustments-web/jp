# PLAN: JP Adjustments Website 

> **Project Planner Auto-Routing:** Proceeding with the 4-Phase methodology & frontend-specialist Deep Design Thinking rules.

## 🧠 Brainstorm: JP Adjustments Website Design

### Context
JP Adjustments needs a professional, highly credible website to offer Forensic Crash Data Retrieval and Heavy Equipment Appraisals to insurance carriers, investigators, and attorneys. The key is conveying absolute authority, technological precision (black box analysis), and industrial expertise. We must avoid generic SaaS "SaaS Blue", "Bento Grid", and "Soft UI" looks.

---

### Option A: "Forensic Brutalism" (Sharp & Edgy)
A highly technical, "data-centric" design. 0px border radii, grid lines visible like a technical blueprint or HUD. Black/Deep Slate background with high-contrast Safety Orange or Neon Green accents.
✅ **Pros:** Instantly communicates "data", "technical", "forensic". Breaks standard corporate clichés.
❌ **Cons:** Might feel too "hacker-ish" for some conservative insurance clients.
📊 **Effort:** Medium

### Option B: "Industrial Premium" (Asymmetric Confidence)
A clean but sharp design. High use of negative space (90/10 split). Massive typography for the H1 headings. Deep Slate backgrounds with Steel Blue and Gunmetal industrial accents.
✅ **Pros:** Very premium, highly credible to attorneys and adjusters. Feels strong and established.
❌ **Cons:** Less visually active than Option A; relies heavily on great typography.
📊 **Effort:** Low

### Option C: "Liquid Digital / Narrative Flow"
A continuous vertical flow with no strict sections. Scrolling triggers data elements (like delta-V, RPM graphs) to animate into the background. Minimalist colors (Monochrome with one stark accent).
✅ **Pros:** Highly engaging, memorable. Demonstrates the "process" of data retrieval dynamically.
❌ **Cons:** Harder to build, requires precise animation tuning for performance.
📊 **Effort:** High

---

## 🛑 SOCRATIC GATE (REQUIRED USER DECISIONS)

Before we start building, please provide feedback on the following implementation questions:

### P0 **TECH STACK & UI LIBRARY**
**Question:** You need modular, easily themeable code. Should we build this as a **Next.js (App Router) + Pure Tailwind CSS** project (avoiding rigid component libraries), or use a simple HTML/Vite setup with a headless UI framework?
**Why This Matters:**
- Next.js + Pure Tailwind gives you ultimate control via `tailwind.config.ts` to easily tweak colors, but avoids generic AI templates like shadcn/ui.
**Options:**
- **Option 1:** Next.js + Pure Tailwind CSS (Recommended for best SEO & theming control)
- **Option 2:** Vite + React + Tailwind CSS
**If Not Specified:** We will default to *Next.js + Pure Tailwind (Custom)* to ensure we hit your "easily change colors" requirement optimally.

### P1 **DESIGN STYLE & PALETTE**
**Question:** Which design approach from the Brainstorm above (Forensic Brutalism, Industrial Premium, or Narrative Flow) fits JP Adjustments best?
**Why This Matters:**
- Affects the emotional trust of attorneys and adjusters. Your rules ban generic soft layouts and cliché templates. 
**Options:**
- A: Forensic Brutalism
- B: Industrial Premium
- C: Liquid Digital / Narrative Flow
**If Not Specified:** Option A's aesthetic but slightly toned down into Option B's layout for a professional authoritative balance. Black, Slate Gray, and Safety Orange.

### P2 **ANIMATION & MOVEMENT**
**Question:** Should we incorporate data-driven animations (e.g., numbers counting up like "delta-v" or speed, subtle grid reveals) to give the site a "forensic analysis" feel, or keep it strictly clean and static?
**Why This Matters:**
- Changes the perceived value of the website. Animations increase engagement but require more performance tuning.
**If Not Specified:** We will use subtle, professional staggered reveals and spring physics for a premium feel without over-doing it.

---

## 🎨 DESIGN COMMITMENT (PRELIMINARY)

*(Awaiting final answers to lock this in, but adhering to the frontend-specialist anti-safe-harbor rules)*:
- **Topological Choice:** Rejecting the "50/50 hero split"; using a massive Typographic hero with asymmetrical overlays.
- **Modern Cliché Scan:** No Bento grids, no soft glassmorphism, NO Purple. 
- **Edges:** Sharp (0px - 2px) to communicate rigid, precise data recovery.
