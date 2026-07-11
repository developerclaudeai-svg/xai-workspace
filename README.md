# Xai – Intelligence Workspace

Xai – Intelligence Workspace is a cinematic product experience that turns raw operational data into structured intelligence, actionable insight, and eventually automation. The experience is built as a narrative-driven landing page with scroll-triggered motion, a Three.js hero scene, and a polished interface that feels like a future command center rather than a static marketing site.

## Project overview

The experience follows a simple narrative arc:

1. Raw data appears as a floating particle field.
2. The scene clusters and connects signals into an emerging network.
3. The network resolves into structured geometry and dashboard elements.
4. The interface reveals a workspace that can support real decisions and automation.

## Technology stack

- Next.js App Router with TypeScript
- Tailwind CSS for layout and visual styling
- Framer Motion for section transitions and micro-interactions
- GSAP + ScrollTrigger for narrative scroll timing
- React Three Fiber + Three.js for the hero scene and immersive previews

## Local setup

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Then open http://localhost:3000 in your browser.

## Key animation and interaction decisions

- Hero: A scroll-driven Three.js scene progresses from particles to geometry and panel assembly, with subtle pointer-responsive motion and ambient light shifts.
- Insight Flow: A pinned narrative section uses staged cards and a dashboard preview to show the progression from ingestion to decision-ready insight.
- Dashboard Preview: The preview panel subtly rotates and pulses as the user moves through the section, reinforcing the feeling of a live system.
- Signature Interaction: The constellation scene uses calm motion and layered overlays to communicate how scattered signals become a coherent operating surface.

## Media and design links

- Demo video: TBD
- Figma: TBD
