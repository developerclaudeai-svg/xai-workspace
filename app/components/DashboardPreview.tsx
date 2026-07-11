"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export function DashboardPreview({ progress }: { progress: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const panelRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!groupRef.current || !panelRef.current) return;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, progress * 0.08, 0.04);
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.15 + progress) * 0.018;
    panelRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 1.8 + progress) * 0.008);
  });

  return (
    <group ref={groupRef}>
      <mesh ref={panelRef} position={[0, 0, 0]}>
        <boxGeometry args={[3.2, 2.2, 0.07]} />
        <meshStandardMaterial color="#0F172A" metalness={0.2} roughness={0.16} transparent opacity={0.96} />
      </mesh>
      <mesh position={[0, 0, 0.04]}>
        <boxGeometry args={[3.1, 2.1, 0.02]} />
        <meshBasicMaterial color="#111827" transparent opacity={0.85} />
      </mesh>
      <mesh position={[-1.05, 0.4, 0.06]}>
        <boxGeometry args={[0.85, 1.3, 0.02]} />
        <meshBasicMaterial color="#111827" transparent opacity={0.9} />
      </mesh>
      <mesh position={[0.55, 0.25, 0.06]}>
        <boxGeometry args={[1.4, 0.8, 0.02]} />
        <meshBasicMaterial color="#0F172A" transparent opacity={0.9} />
      </mesh>
      <mesh position={[0.55, -0.6, 0.06]}>
        <boxGeometry args={[1.4, 0.7, 0.02]} />
        <meshBasicMaterial color="#111827" transparent opacity={0.9} />
      </mesh>
      <mesh position={[0.55, 0.25, 0.08]}>
        <boxGeometry args={[1.35, 0.74, 0.01]} />
        <meshBasicMaterial color="#6EE7FF" transparent opacity={0.16} />
      </mesh>
      <mesh position={[1.1, 0.88, 0.08]}>
        <boxGeometry args={[0.16, 0.16, 0.02]} />
        <meshBasicMaterial color="#7C5CFC" />
      </mesh>
      <mesh position={[1.0, -0.4, 0.08]}>
        <boxGeometry args={[0.16, 0.16, 0.02]} />
        <meshBasicMaterial color="#6EE7FF" />
      </mesh>
      <mesh position={[-0.95, 0.78, 0.08]}>
        <boxGeometry args={[0.26, 0.18, 0.02]} />
        <meshBasicMaterial color="#6EE7FF" transparent opacity={0.85} />
      </mesh>
      <mesh position={[-0.95, 0.5, 0.08]}>
        <boxGeometry args={[0.34, 0.08, 0.02]} />
        <meshBasicMaterial color="#94A3B8" transparent opacity={0.75} />
      </mesh>
      <mesh position={[-0.95, 0.26, 0.08]}>
        <boxGeometry args={[0.42, 0.08, 0.02]} />
        <meshBasicMaterial color="#94A3B8" transparent opacity={0.6} />
      </mesh>
      <mesh position={[0.4, -0.18, 0.08]}>
        <boxGeometry args={[0.95, 0.08, 0.02]} />
        <meshBasicMaterial color="#6EE7FF" transparent opacity={0.9} />
      </mesh>
      <mesh position={[0.48, -0.34, 0.08]}>
        <boxGeometry args={[0.82, 0.08, 0.02]} />
        <meshBasicMaterial color="#94A3B8" transparent opacity={0.6} />
      </mesh>
      <mesh position={[0.3, -0.74, 0.08]}>
        <boxGeometry args={[0.9, 0.08, 0.02]} />
        <meshBasicMaterial color="#6EE7FF" transparent opacity={0.55} />
      </mesh>
      <mesh position={[-0.2, -0.74, 0.08]}>
        <boxGeometry args={[0.34, 0.08, 0.02]} />
        <meshBasicMaterial color="#94A3B8" transparent opacity={0.6} />
      </mesh>
    </group>
  );
}
