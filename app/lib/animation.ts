import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export type HeroVisualState = {
  progress: number;
  stage: number;
  connectionOpacity: number;
  structureScale: number;
  panelOpacity: number;
  cameraZoom: number;
  sceneScale: number;
  glowOpacity: number;
};

export const heroFrames = [
  { id: "frame-1", label: "Raw particle field", progress: 0 },
  { id: "frame-2", label: "Particle clustering", progress: 0.22 },
  { id: "frame-3", label: "Node network", progress: 0.42 },
  { id: "frame-4", label: "Structured geometry", progress: 0.62 },
  { id: "frame-5", label: "Dashboard assembly", progress: 0.8 },
  { id: "frame-6", label: "Intelligence workspace", progress: 1 },
];

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export function getVisualState(progress: number): HeroVisualState {
  const eased = progress * progress * (3 - 2 * progress);

  if (eased < 0.22) {
    return {
      progress: eased,
      stage: 1,
      connectionOpacity: 0,
      structureScale: 0.84 + eased * 0.02,
      panelOpacity: 0,
      cameraZoom: 1 - eased * 0.02,
      sceneScale: 1 + eased * 0.01,
      glowOpacity: 0.28 + eased * 0.04,
    };
  }

  if (eased < 0.42) {
    const networkProgress = (eased - 0.22) / 0.2;
    return {
      progress: eased,
      stage: 2,
      connectionOpacity: clamp(networkProgress, 0, 1),
      structureScale: 0.86 + networkProgress * 0.04,
      panelOpacity: 0,
      cameraZoom: 0.98 - networkProgress * 0.03,
      sceneScale: 1.01 + networkProgress * 0.015,
      glowOpacity: 0.32 + networkProgress * 0.12,
    };
  }

  if (eased < 0.62) {
    const geometryProgress = (eased - 0.42) / 0.2;
    return {
      progress: eased,
      stage: 3,
      connectionOpacity: 1,
      structureScale: 0.9 + geometryProgress * 0.08,
      panelOpacity: 0,
      cameraZoom: 0.95 - geometryProgress * 0.02,
      sceneScale: 1.025 + geometryProgress * 0.015,
      glowOpacity: 0.44 + geometryProgress * 0.1,
    };
  }

  if (eased < 0.8) {
    const assemblyProgress = (eased - 0.62) / 0.18;
    return {
      progress: eased,
      stage: 4,
      connectionOpacity: 1,
      structureScale: 0.98 + assemblyProgress * 0.08,
      panelOpacity: clamp(assemblyProgress, 0, 1),
      cameraZoom: 0.93 - assemblyProgress * 0.025,
      sceneScale: 1.04 + assemblyProgress * 0.015,
      glowOpacity: 0.54 + assemblyProgress * 0.12,
    };
  }

  return {
    progress: eased,
    stage: 5,
    connectionOpacity: 1,
    structureScale: 1.06,
    panelOpacity: 1,
    cameraZoom: 0.905,
    sceneScale: 1.055,
    glowOpacity: 0.66,
  };
}

export function createHeroScrollTimeline({
  trigger,
  onUpdate,
}: {
  trigger: HTMLElement | null;
  onUpdate: (state: HeroVisualState) => void;
}) {
  if (!trigger || typeof window === "undefined") {
    return null;
  }

  const state = { progress: 0 };

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger,
      start: "top top",
      end: "+=2400",
      scrub: 0.95,
      pin: true,
      pinSpacing: false,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const nextProgress = clamp(self.progress, 0, 1);
        state.progress = nextProgress;
        const nextState = getVisualState(nextProgress);
        if (process.env.NODE_ENV !== "production") {
          console.debug("[HeroScroll]", {
            progress: nextProgress,
            stage: nextState.stage,
            label: heroFrames[Math.min(Math.floor(nextProgress * (heroFrames.length - 1)), heroFrames.length - 1)].label,
          });
        }
        onUpdate(nextState);
      },
    },
    defaults: {
      ease: "power3.out",
    },
  });

  timeline
    .addLabel("stage-1", 0)
    .to(state, { progress: 0.24, duration: 0.34, ease: "power2.out" }, 0)
    .addLabel("stage-2", 0.3)
    .to(state, { progress: 0.46, duration: 0.32, ease: "power2.inOut" }, 0.3)
    .addLabel("stage-3", 0.64)
    .to(state, { progress: 0.72, duration: 0.36, ease: "power3.inOut" }, 0.64)
    .addLabel("stage-4", 1)
    .to(state, { progress: 1, duration: 0.3, ease: "expo.out" }, 1);

  return timeline;
}
