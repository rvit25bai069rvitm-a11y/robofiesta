# ROBOFIESTA 2025 — "THE MACHINE AWAKENS"
### A Cinematic 3D Scroll Experience · RVITM
> Build prompt & experiential story guide for a theatrical, animation-heavy, UI/UX-driven website.

---

## 0. ONE-LINE BRIEF

Build a **single-page, scroll-driven cinematic website** for **Robofiesta 2025 (RVITM)** that feels like walking into a movie. The scroll is the projector. As the user scrolls, a story unfolds in **3D chapters** — from a dark, dormant lab, to the ignition of the event, through the full **event catalog**, ending in a **glowing wall of credits** honoring every teacher and sponsor (photos only — **no sponsor descriptions/details**), with a timeline spine running through the whole journey.

The feeling to chase: **IMAX title sequence meets a robotics arena reveal.** Every section should earn a small gasp.

---

## 1. THE STORY (the emotional spine)

The site is not a page. It's a **five-act film**. The scrollbar is the timeline. The user is the camera.

### ACT I — "DORMANT" (Hero / The Present, frozen)
- Open in near-darkness. A single robot silhouette floats in 3D space, powered down, slow idle rotation.
- Faint particles drift like dust in a projector beam. Ambient hum.
- Big kinetic title assembles from fragments: **ROBOFIESTA** then **2025**, then a subline: *RVITM · The Machine Awakens.*
- Micro-copy at bottom: *"Scroll to begin."* with a pulsing down-chevron.
- **Beat:** stillness. Everything is waiting for the user.

### ACT II — "IGNITION" (The origin — RVITM 2025)
- First scroll = the robot's eyes light up. A surge of energy travels along a glowing **timeline spine** that will persist for the rest of the site.
- Text reveals the founding narrative:
  > *"It began at RVITM. 2025. A campus that decided the future shouldn't wait."*
  > *"Robofiesta was born — not as an event, but as an awakening."*
- Camera pushes forward through the particle field into the arena.

### ACT III — "THE ARENA" (Event Catalog)
- The world opens into a 3D arena. Events appear as **floating holographic cards / pods**, each snapping into focus as it enters the viewport.
- This is the heart of the site — the **event catalog**, presented as a guided cinematic reel, not a boring grid.
- Each event = its own mini-scene (see §4).

### ACT IV — "THE MINDS" (Credits — Teachers & Faculty)
- Tone shifts warm. Lighting softens from neon-cold to gold.
- A **portrait wall** of teachers/faculty/mentors slides in — photos, names, roles. Cinematic slow parallax.
- Framed as: *"Behind every machine, a mentor."*

### ACT V — "THE ALLIES" (Credits — Sponsors) + Finale
- Sponsors appear as a **luminous logo/photo constellation** — **photos/logos ONLY, no descriptions, no tiers spelled out, no blurbs.** Just faces/marks, glowing, respected.
- Framed as: *"Made possible by those who believed."*
- **Finale:** all robots power up together, timeline spine completes end-to-end, title reprises, a final CTA glows: **Register / Explore / Relive 2025.**
- End card fades like a film credit roll.

---

## 2. VISUAL THEME & ART DIRECTION

| Element | Direction |
|---|---|
| **Overall** | Dark cinematic 3D. Deep space-lab. High contrast, volumetric light. |
| **Palette** | Base `#05060A` near-black → `#0B1020` navy. Accents: electric cyan `#22E3FF`, plasma magenta `#FF3DAE`, energy amber `#FFB347` (used only in credits/warmth). |
| **Lighting** | Volumetric god-rays, rim-light on all 3D objects, bloom on emissive edges. |
| **Material** | Brushed metal + glass + emissive neon lines. Fresnel/glow on robot edges. |
| **Typography** | Display: a wide techy grotesk (e.g. *Space Grotesk / Orbitron / Michroma*) for titles. Body: clean humanist sans (*Inter / Sora*). Big, kinetic, letter-spaced. |
| **Texture** | Subtle film grain overlay, faint scanlines, chromatic aberration on transitions only. |
| **Mood** | Awe, momentum, respect. Cold-tech in the middle, human-warm at the credits. |

**Motion is the brand.** Nothing appears statically — everything enters, assembles, ignites, or floats in.

---

## 3. THE TIMELINE SPINE (the aligned through-line)

A **vertical glowing timeline** runs down the center/left, aligned across every section — it is the literal and narrative backbone.

- As you scroll, a **light travels down the spine**, filling it like charging energy.
- Each act/event **docks onto the spine** at an aligned node (a pulsing dot).
- Nodes are perfectly aligned to a shared vertical rail so the whole story reads as one continuous machine turning on.
- Scroll progress = spine fill %. At 100%, spine glows fully and pulses once (finale trigger).
- On mobile, the spine collapses to a thin left-edge rail with the same fill behavior.

> **Rule:** The timeline is aligned and continuous — never let a section break the rail. Keep all nodes on the same X axis.

---

## 4. EVENT CATALOG — the reel (ACT III)

Present events as a **cinematic sequence of pods**, one dramatic reveal each. Use placeholder events; swap real names later.

Suggested catalog structure (each is a self-contained mini-scene):

1. **RoboRace** — a bot streaks across, motion-blur trail.
2. **Robo Soccer / Robo War** — two bots clash, sparks, impact shake.
3. **Line Follower** — a glowing path snakes through the scene.
4. **Maze Solver** — walls build up in 3D, a bot threads them.
5. **Drone Zone** — a drone lifts off, camera tilts up.
6. **Code Sprint / Tech Quiz** — holographic code rains in.
7. **Innovation Expo** — projects bloom like a constellation.

**Each event pod includes (UI):**
- 3D model / holographic frame that assembles on entry.
- Event name (kinetic reveal), one-line tagline, and small meta chips (date · venue · type) aligned to the timeline node.
- Subtle hover/tap = pod rotates, glow intensifies, reveals a **"Details"** affordance.
- Snap-scroll: each event locks to viewport center as a "shot."

**Motion recipe per pod:** fade-up + scale-from-0.9 + emissive line draw + camera micro-parallax. Stagger children by ~80ms.

---

## 5. CREDITS — teachers & sponsors (ACT IV & V)

### Teachers / Faculty (with photos)
- Portrait cards: circular or hex-framed photo, name, role/designation.
- Warm gold rim-light, slow parallax drift, gentle float.
- Reveal in a staggered cascade as the wall enters view.
- Copy header: *"The Minds Behind It."*

### Sponsors (photos/logos ONLY)
- **Do NOT show sponsor details** — no descriptions, no tier labels, no marketing blurbs, no links dumps.
- Render as a **constellation / grid of glowing logo-photo tiles** on dark canvas.
- Equal, respectful treatment. Soft pulse, subtle magnetic hover.
- Copy header: *"Powered By."* (nothing more per sponsor than their mark/photo + name if provided.)

> **Hard rule from brief:** sponsors = **visuals + credit only.** Keep it clean, prestigious, silent.

---

## 6. INTERACTION & SCROLL MECHANICS

- **Scroll = time.** Drive everything off scroll progress (0→1). The narrative literally "starts from present" and moves through the story as you scroll.
- **Scroll-linked 3D camera:** camera dollies/pans through the scene on scroll (scrollytelling). Consider pinned sections (ScrollTrigger pin) for key beats.
- **Section snapping** for hero, ignition, each event shot, and finale.
- **Parallax layers:** background particles (slow), midground robots (medium), foreground UI (fast).
- **Reveal-on-enter:** IntersectionObserver / ScrollTrigger for every text and card.
- **Micro-interactions:** magnetic buttons, cursor-follow glow, tilt-on-hover cards, animated counters (e.g., "2025", "X events").
- **Sound (optional, muted by default):** ambient hum, ignition whoosh, soft UI ticks. Always give a mute toggle.
- **Loading:** a cinematic preloader — logo assembling + progress as an energy bar charging the spine, then curtain-lift into Act I.

---

## 7. TECH STACK (recommended)

- **3D:** Three.js + React Three Fiber (`@react-three/fiber`, `@react-three/drei`) OR Spline for faster art-directed scenes.
- **Scroll animation:** GSAP + ScrollTrigger (best for scrollytelling), or Framer Motion for React-native reveals. Lenis for smooth inertia scroll.
- **Framework:** Next.js / React (or Vite + React). Tailwind for UI layout.
- **Postprocessing:** `@react-three/postprocessing` for Bloom, Vignette, ChromaticAberration, Noise (film grain).
- **Assets:** GLB/GLTF robot models (Draco-compressed), or stylized primitives if no models.

### Performance guardrails (heavy animation ≠ heavy site)
- Lazy-load 3D scenes per act; unmount off-screen heavy canvases.
- Cap DPR to ~1.5, use instancing for particles, compress textures (KTX2/Basis).
- Respect `prefers-reduced-motion`: swap 3D for elegant static/parallax fallback.
- Target 60fps desktop, graceful degrade on mobile (lower particle counts, simpler shaders).
- Preload hero, defer later acts.

---

## 8. STRUCTURE / SECTION MAP (implementation order)

```
[Preloader]        → energy-bar charging the timeline spine, curtain lift
[Act I  Hero]      → dormant robot, kinetic title, "Scroll to begin"
[Act II Ignition]  → RVITM 2025 origin story, spine lights up
[Act III Arena]    → EVENT CATALOG reel (pinned, event-by-event shots)
[Act IV Minds]     → TEACHERS credits (photo portrait wall, warm)
[Act V  Allies]    → SPONSORS constellation (logos/photos only) + FINALE
[End Card / CTA]   → power-up, spine complete, Register/Explore, footer
```

The **timeline spine is aligned and persistent** across all sections — a single continuous rail with docked nodes.

---

## 9. COPY DECK (drop-in cinematic lines)

- Hero: **ROBOFIESTA 2025** · *RVITM · The Machine Awakens* · *Scroll to begin.*
- Ignition: *"It began at RVITM. 2025."* / *"The future stopped waiting."*
- Arena intro: *"Enter the Arena."*
- Event tagline pattern: *"Where [X] meets machine."*
- Teachers: *"The Minds Behind It."* / *"Behind every machine, a mentor."*
- Sponsors: *"Powered By."* / *"Made possible by those who believed."*
- Finale: *"This was Robofiesta 2025."* / **Register · Explore · Relive.**

---

## 10. DEFINITION OF DONE (director's checklist)

- [ ] Scroll starts in the "present" (dormant hero) and moves through the story cinematically.
- [ ] One continuous, **aligned timeline spine** with docked nodes across all sections.
- [ ] Full narrative arc: RVITM 2025 origin → event catalog → credits → finale.
- [ ] Event catalog rendered as **3D animated pods**, one dramatic reveal each.
- [ ] Teachers credited **with photos** (warm portrait wall).
- [ ] Sponsors shown as **photos/logos only — zero details/blurbs**.
- [ ] Heavy but performant animation; `prefers-reduced-motion` fallback exists.
- [ ] Feels like a movie — preloader curtain, volumetric light, bloom, grain, kinetic type.
- [ ] Mobile: spine collapses to edge rail, particle counts reduced, still cinematic.

---

### NORTH STAR
> *When someone scrolls this site, they shouldn't feel like they're reading a page.
> They should feel like the lights just went down and the show is about to start.*
