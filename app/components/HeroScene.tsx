"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, PerspectiveCamera, Sparkles } from "@react-three/drei";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMouseParallax } from "../hooks/useMouseParallax";
import { createHeroScrollTimeline, heroFrames, type HeroVisualState } from "../lib/animation";
import { DashboardPanel } from "./DashboardPanel";

function createParticleField(count: number, seed: number) {
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    const angle = (i / count) * Math.PI * 2 + seed * 0.37;
    const radius = 0.6 + ((i * 37 + seed * 13) % 100) / 100 * 1.8;
    const height = (((i * 29 + seed * 11) % 100) / 100 - 0.5) * 2.4;
    arr[i * 3 + 0] = Math.cos(angle) * radius + ((i % 7) - 3) * 0.14;
    arr[i * 3 + 1] = Math.sin(angle * 0.7) * 1.2 + height;
    arr[i * 3 + 2] = Math.sin(angle * 1.3) * 1.4 + ((i % 5) - 2) * 0.16;
  }
  return arr;
}

function createConnectionField(count: number, seed: number) {
  const arr = new Float32Array(count * 6);
  for (let i = 0; i < count; i += 1) {
    const angle = (i / count) * Math.PI * 2 + seed * 0.41;
    const radius = 0.8 + ((i * 19 + seed * 21) % 100) / 100 * 1.6;
    arr[i * 6 + 0] = Math.cos(angle) * radius;
    arr[i * 6 + 1] = Math.sin(angle * 0.8) * 1.1;
    arr[i * 6 + 2] = Math.sin(angle * 1.2) * 0.8;
    arr[i * 6 + 3] = Math.cos(angle + 0.7) * radius * 0.85;
    arr[i * 6 + 4] = Math.sin(angle * 0.8 + 0.7) * 1.1;
    arr[i * 6 + 5] = Math.sin(angle * 1.2 + 0.7) * 0.8;
  }
  return arr;
}

function Particles({ progress, pointer, connectionOpacity, sceneScale }: { progress: number; pointer: { x: number; y: number }; connectionOpacity: number; sceneScale: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const driftRef = useRef({ x: 0, y: 0, z: 0, rotationX: 0, rotationY: 0, scale: 0.95 });
  const basePositions = useMemo(() => createParticleField(700, 1.73), []);
  const animatedPositionsRef = useRef<Float32Array>(new Float32Array(basePositions));

  const linePositions = useMemo(() => createConnectionField(700, 1.73), []);

  useFrame((state) => {
    if (!pointsRef.current || !groupRef.current || !linesRef.current) return;
    const delta = state.clock.getDelta();
    const t = state.clock.elapsedTime;
    const material = pointsRef.current.material as THREE.PointsMaterial;
    const lineMaterial = linesRef.current.material as THREE.LineBasicMaterial;
    const motionPhase = progress * 1.2;
    const pointerWorldX = pointer.x * 0.6;
    const pointerWorldY = pointer.y * 0.5;
    const pointerWorldZ = 0.24 + progress * 0.08;
    const influenceRadius = 1.3 + (1 - progress) * 0.2;
    const positionAttribute = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
    const animatedPositions = animatedPositionsRef.current;

    const targetX = pointer.x * 0.34 + Math.sin(t * 0.36 + motionPhase) * 0.04;
    const targetY = pointer.y * 0.2 + Math.cos(t * 0.24 + motionPhase * 0.7) * 0.03;
    const targetZ = progress > 0.4 ? Math.sin(t * 0.18 + progress) * 0.06 - (progress - 0.4) * 0.14 : 0;
    const targetScale = 0.9 + sceneScale * 0.08 + (1 - progress) * 0.02;

    driftRef.current.x = THREE.MathUtils.damp(driftRef.current.x, targetX, 0.08, delta);
    driftRef.current.y = THREE.MathUtils.damp(driftRef.current.y, targetY, 0.08, delta);
    driftRef.current.z = THREE.MathUtils.damp(driftRef.current.z, targetZ, 0.08, delta);
    driftRef.current.rotationX = THREE.MathUtils.damp(driftRef.current.rotationX, pointer.y * 0.12 + Math.sin(t * 0.16) * 0.04, 0.08, delta);
    driftRef.current.rotationY = THREE.MathUtils.damp(driftRef.current.rotationY, pointer.x * 0.16 + Math.sin(t * 0.12) * 0.06, 0.08, delta);
    driftRef.current.scale = THREE.MathUtils.damp(driftRef.current.scale, targetScale, 0.08, delta);

    pointsRef.current.rotation.y = driftRef.current.rotationY;
    pointsRef.current.rotation.x = driftRef.current.rotationX;
    pointsRef.current.position.z = driftRef.current.z;
    groupRef.current.position.set(driftRef.current.x, driftRef.current.y + Math.sin(t * 0.42) * 0.02, 0);
    groupRef.current.scale.setScalar(driftRef.current.scale);

    for (let i = 0; i < 700; i += 1) {
      const baseIndex = i * 3;
      const baseX = basePositions[baseIndex];
      const baseY = basePositions[baseIndex + 1];
      const baseZ = basePositions[baseIndex + 2];
      const dx = baseX - pointerWorldX;
      const dy = baseY - pointerWorldY;
      const dz = baseZ - pointerWorldZ;
      const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);

      if (distance < influenceRadius) {
        const influence = (1 - distance / influenceRadius) * 0.08;
        const orbitAngle = t * 0.9 + i * 0.12 + progress * 1.1;
        const tangentX = -Math.sin(orbitAngle) * influence;
        const tangentY = Math.cos(orbitAngle) * influence;
        const lift = Math.sin(orbitAngle * 0.7) * influence * 0.03;

        animatedPositions[baseIndex] = baseX + tangentX;
        animatedPositions[baseIndex + 1] = baseY + tangentY;
        animatedPositions[baseIndex + 2] = baseZ + lift;
      } else {
        animatedPositions[baseIndex] = baseX;
        animatedPositions[baseIndex + 1] = baseY;
        animatedPositions[baseIndex + 2] = baseZ;
      }
    }

    positionAttribute.array = animatedPositions;
    positionAttribute.needsUpdate = true;
    material.opacity = THREE.MathUtils.clamp(0.56 + Math.sin(t * 1.9 + progress) * 0.08 + connectionOpacity * 0.12, 0.45, 0.8);
    lineMaterial.opacity = THREE.MathUtils.clamp(connectionOpacity * 0.58 + Math.sin(t * 1.4 + progress * 0.8) * 0.03, 0.12, 0.62);
  });

  return (
    <group ref={groupRef}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[basePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#6EE7FF" size={0.03} transparent opacity={0.7} depthWrite={false} />
      </points>
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#7C5CFC" transparent opacity={0.2} depthWrite={false} />
      </lineSegments>
    </group>
  );
}

function HeroLights({ progress, pointer }: { progress: number; pointer: { x: number; y: number } }) {
  const lightARef = useRef<THREE.PointLight>(null);
  const lightBRef = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    if (!lightARef.current || !lightBRef.current) return;
    const hoverX = pointer.x * 0.25;
    const hoverY = pointer.y * 0.18;
    const depthShift = 0.04 + progress * 0.02;

    lightARef.current.intensity = 1.05 + Math.sin(state.clock.elapsedTime * 0.7 + progress) * 0.03 + hoverX * 0.02;
    lightARef.current.position.set(2.7 + hoverX * 0.3, 2.6 + hoverY * 0.25, 3.8 + depthShift);

    lightBRef.current.intensity = 0.74 + Math.cos(state.clock.elapsedTime * 0.45 + progress * 1.4) * 0.02 + hoverY * 0.01;
    lightBRef.current.position.set(-2.8 + hoverY * 0.2, -2.1 + hoverX * 0.16, 3.2 + depthShift * 0.6);
  });

  return (
    <>
      <pointLight ref={lightARef} position={[3, 3, 4]} intensity={1.2} color="#6EE7FF" />
      <pointLight ref={lightBRef} position={[-3, -2, 3]} intensity={0.8} color="#7C5CFC" />
    </>
  );
}

function SceneCamera({ cameraZoom, progress, pointer }: { cameraZoom: number; progress: number; pointer: { x: number; y: number } }) {
  useFrame((state) => {
    const targetX = pointer.x * 0.06 + Math.sin(progress * 1.2 + state.clock.elapsedTime * 0.12) * 0.02;
    const targetY = pointer.y * 0.05 + Math.cos(progress * 0.8 + state.clock.elapsedTime * 0.1) * 0.04;
    const targetZ = 5.8 / cameraZoom - progress * 0.18;

    state.camera.position.lerp(new THREE.Vector3(targetX, targetY, targetZ), 0.05);
    if (state.camera instanceof THREE.PerspectiveCamera) {
      state.camera.fov = THREE.MathUtils.damp(state.camera.fov, 44 / cameraZoom + progress * 0.06, 0.06, state.clock.getDelta());
      state.camera.updateProjectionMatrix();
    }
  });

  return null;
}

function GeometryLayer({ progress, pointer, panelOpacity, glowOpacity, sceneScale }: { progress: number; pointer: { x: number; y: number }; panelOpacity: number; glowOpacity: number; sceneScale: number }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, pointer.x * 0.18, 0.04);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, pointer.y * 0.12, 0.04);
    groupRef.current.position.z = -0.2 + progress * 0.12;
    groupRef.current.scale.setScalar(sceneScale * (0.92 + progress * 0.12));
  });

  const panelReveal = Math.min(Math.max((progress - 0.62) / 0.18, 0), 1);
  const topPanelY = 0.4 - (1 - panelReveal) * 0.22;
  const bottomPanelY = -0.45 + (1 - panelReveal) * 0.16;
  const sidePanelX = progress > 0.7 ? 0.78 : 0.9;
  const gridOpacity = Math.min(Math.max((progress - 0.42) / 0.2, 0), 1) * 0.16;
  const gridScale = 0.92 + progress * 0.12;

  return (
    <group ref={groupRef}>
      <mesh position={[0, topPanelY, 0]}>
        <boxGeometry args={[2.4, 1.3, 0.04]} />
        <meshStandardMaterial color="#111827" emissive="#0f172a" emissiveIntensity={0.2 + glowOpacity * 0.05} transparent opacity={0.86} />
      </mesh>
      <mesh position={[0, bottomPanelY, 0.05]}>
        <boxGeometry args={[2.2, 0.6, 0.04]} />
        <meshStandardMaterial color="#0b1120" emissive="#111827" emissiveIntensity={0.16 + glowOpacity * 0.04} transparent opacity={0.84} />
      </mesh>
      <mesh position={[-0.76, -0.2 + (1 - panelReveal) * 0.1, 0.08]}>
        <boxGeometry args={[0.7, 0.7, 0.04]} />
        <meshStandardMaterial color="#111827" emissive="#6EE7FF" emissiveIntensity={0.18 + panelReveal * 0.03} transparent opacity={0.84 + panelReveal * 0.06} />
      </mesh>
      <mesh position={[sidePanelX, -0.2 + (1 - panelReveal) * 0.1, 0.08]}>
        <boxGeometry args={[0.7, 0.7, 0.04]} />
        <meshStandardMaterial color="#111827" emissive="#7C5CFC" emissiveIntensity={0.14 + panelReveal * 0.03} transparent opacity={0.82 + panelReveal * 0.06} />
      </mesh>
      <mesh position={[0, -0.16, 0.12]} scale={[gridScale, gridScale, 1]}>
        <planeGeometry args={[2.2, 2.2, 10, 10]} />
        <meshBasicMaterial color="#6EE7FF" transparent opacity={gridOpacity} wireframe />
      </mesh>
      <mesh position={[0, -0.2, 0.16]}>
        <boxGeometry args={[0.5, 0.28, 0.03]} />
        <meshBasicMaterial color="#6EE7FF" transparent opacity={panelOpacity} />
      </mesh>
      <mesh position={[0, -0.13, 0.18]}>
        <boxGeometry args={[0.72, 0.08, 0.02]} />
        <meshBasicMaterial color="#FFFFFF" transparent opacity={panelOpacity * 0.8} />
      </mesh>
      <mesh position={[0, -0.28, 0.18]}>
        <boxGeometry args={[0.9, 0.08, 0.02]} />
        <meshBasicMaterial color="#94A3B8" transparent opacity={panelOpacity * 0.6} />
      </mesh>
    </group>
  );
}

export function HeroScene() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const { x, y } = useMouseParallax();
  const shouldReduceMotion = useReducedMotion();
  const initialVisualState = useMemo<HeroVisualState>(
    () => ({
      progress: 0,
      stage: 1,
      connectionOpacity: 0,
      panelOpacity: 0,
      cameraZoom: 1,
      sceneScale: 1,
      glowOpacity: 0.32,
    }),
    [],
  );
  const [visualState, setVisualState] = useState<HeroVisualState>(initialVisualState);
  const visualStateRef = useRef<HeroVisualState>(initialVisualState);

  useEffect(() => {
    visualStateRef.current = visualState;
  }, [visualState]);

  useLayoutEffect(() => {
    const root = sceneRef.current;
    const trigger = root?.closest("section");

    if (typeof window === "undefined") {
      return;
    }

    if (!root || shouldReduceMotion || !trigger) {
      setVisualState(initialVisualState);
      visualStateRef.current = initialVisualState;
      return;
    }

    // Scope all hero animation work to a GSAP context so Strict Mode and hot reloads can be reverted cleanly.
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      let timeline = null as ReturnType<typeof createHeroScrollTimeline> | null;
      let refreshFrame = 0;

      const scheduleRefresh = () => {
        window.cancelAnimationFrame(refreshFrame);
        refreshFrame = window.requestAnimationFrame(() => {
          ScrollTrigger.refresh();
        });
      };

      const handleResize = () => {
        scheduleRefresh();
      };

      timeline = createHeroScrollTimeline({
        trigger,
        onUpdate: (nextState) => {
          const previous = visualStateRef.current;
          if (
            previous.progress !== nextState.progress ||
            previous.stage !== nextState.stage ||
            previous.panelOpacity !== nextState.panelOpacity ||
            previous.connectionOpacity !== nextState.connectionOpacity
          ) {
            visualStateRef.current = nextState;
            setVisualState(nextState);
          }
        },
      });

      scheduleRefresh();
      window.addEventListener("resize", handleResize);

      return () => {
        window.removeEventListener("resize", handleResize);
        window.cancelAnimationFrame(refreshFrame);
        timeline?.kill();
        ScrollTrigger.getAll().forEach((triggerInstance) => {
          if (triggerInstance.trigger === trigger || triggerInstance.trigger === root) {
            triggerInstance.kill();
          }
        });
      };
    }, root);

    return () => {
      // Revert the scoped context to remove any lingering timelines, tweens, and ScrollTrigger instances.
      ctx.revert();
    };
  }, [initialVisualState, shouldReduceMotion]);

  return (
    <motion.div
      ref={sceneRef}
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="relative h-[520px] w-full overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/35 shadow-[0_30px_120px_rgba(6,10,20,0.55)] backdrop-blur"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(110,231,255,0.12),transparent_62%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 50% 50%, rgba(110,231,255,0.2), transparent 38%), linear-gradient(transparent 0%, rgba(255,255,255,0.025) 50%, transparent 100%)", backgroundSize: "100% 100%, 100% 18px" }} />
      <div className="pointer-events-none absolute inset-0 opacity-[0.14] [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:60px_60px]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(110,231,255,0.14),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(124,92,252,0.12),transparent_26%)]" />
      <Canvas camera={{ position: [0, 0, 6], fov: 46 }} dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 6]} fov={46} />
        <SceneCamera cameraZoom={visualState.cameraZoom} progress={visualState.progress} pointer={{ x, y }} />
        <ambientLight intensity={0.4} />
        <HeroLights progress={visualState.progress} pointer={{ x, y }} />
        {!shouldReduceMotion && <Particles progress={visualState.progress} pointer={{ x, y }} connectionOpacity={visualState.connectionOpacity} sceneScale={visualState.sceneScale} />}
        {!shouldReduceMotion && <GeometryLayer progress={visualState.progress} pointer={{ x, y }} panelOpacity={visualState.panelOpacity} glowOpacity={visualState.glowOpacity} sceneScale={visualState.sceneScale} />}
        <Float speed={1.1} rotationIntensity={0.04} floatIntensity={0.12}>
          <Sparkles count={60} scale={4.5} size={2.8} speed={0.16} opacity={0.16} color="#6EE7FF" />
        </Float>
      </Canvas>
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-3 sm:p-4">
        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.98 }}
          animate={{ opacity: visualState.panelOpacity, y: 0, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-auto h-[86%] w-full max-w-5xl"
        >
          <DashboardPanel />
        </motion.div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center pb-6">
        <div className="rounded-full border border-white/10 bg-slate-950/40 px-4 py-2 text-[0.7rem] uppercase tracking-[0.3em] text-slate-400 backdrop-blur">
          {heroFrames[Math.min(Math.floor(visualState.progress * (heroFrames.length - 1)), heroFrames.length - 1)].label}
        </div>
      </div>
    </motion.div>
  );
}
