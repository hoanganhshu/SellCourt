"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import * as THREE from "three";

const GROUND_Y = -2.0;
const BOUNCE_HEIGHT = 4.2;

// Fewer orbs, simple geometry = smooth 60fps
const ORBS = [
  { x: -2.0, z:  0.2,  r: 0.30, color: "#a78bfa", emissive: "#6d28d9", phase: 0,   speed: 0.72 },
  { x: -1.2, z: -0.6,  r: 0.24, color: "#34d399", emissive: "#059669", phase: 0.8, speed: 0.88 },
  { x: -0.4, z:  0.7,  r: 0.28, color: "#f472b6", emissive: "#be185d", phase: 1.6, speed: 0.64 },
  { x:  0.5, z: -0.4,  r: 0.26, color: "#60a5fa", emissive: "#1d4ed8", phase: 0.4, speed: 0.80 },
  { x:  1.3, z:  0.5,  r: 0.32, color: "#fb923c", emissive: "#c2410c", phase: 1.2, speed: 0.76 },
  { x:  2.0, z: -0.3,  r: 0.22, color: "#e879f9", emissive: "#86198f", phase: 2.0, speed: 0.92 },
  { x: -2.4, z: -0.5,  r: 0.20, color: "#38bdf8", emissive: "#0369a1", phase: 1.0, speed: 0.84 },
  { x:  0.1, z: -0.9,  r: 0.25, color: "#a3e635", emissive: "#4d7c0f", phase: 2.4, speed: 0.68 },
  { x: -1.7, z:  0.9,  r: 0.21, color: "#f9a8d4", emissive: "#db2777", phase: 3.1, speed: 0.78 },
  { x:  1.7, z: -0.8,  r: 0.23, color: "#fcd34d", emissive: "#d97706", phase: 2.8, speed: 0.70 },
  { x:  0.9, z:  0.9,  r: 0.19, color: "#6ee7b7", emissive: "#059669", phase: 1.9, speed: 0.82 },
] as const;

function GlowOrb({
  x, z, r, color, emissive, phase, speed,
}: (typeof ORBS)[number]) {
  const meshRef  = useRef<THREE.Mesh>(null);
  const glowRef  = useRef<THREE.Mesh>(null);

  const mat = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: new THREE.Color(color),
      emissive: new THREE.Color(emissive),
      emissiveIntensity: 0.6,
      roughness: 0.08,
      metalness: 0.85,
    });
  }, [color, emissive]);

  const glowMat = useMemo(() => {
    return new THREE.MeshBasicMaterial({
      color: new THREE.Color(emissive),
      transparent: true,
      opacity: 0.12,
      side: THREE.BackSide,
    });
  }, [emissive]);

  useFrame((state) => {
    if (!meshRef.current || !glowRef.current) return;
    const t = state.clock.elapsedTime;
    const raw    = Math.sin(t * speed + phase);
    const bounce = Math.abs(raw);
    const y      = GROUND_Y + r + bounce * BOUNCE_HEIGHT;

    // Position
    meshRef.current.position.set(x, y, z);
    glowRef.current.position.set(x, y, z);

    // Slow spin
    meshRef.current.rotation.y = t * 0.4;
    meshRef.current.rotation.z = t * 0.15;

    // Squash & stretch
    const nearGround = bounce < 0.18;
    const squash  = nearGround ? 0.35 + bounce * (0.65 / 0.18) : 1;
    const stretch = nearGround ? 1.75 - bounce * (0.75 / 0.18) : 1;
    meshRef.current.scale.set(stretch, squash, stretch);
    glowRef.current.scale.set(stretch * 1.35, squash * 1.35, stretch * 1.35);

    // Glow pulse
    const pulse = 0.08 + Math.sin(t * 2.5 + phase) * 0.04;
    (glowRef.current.material as THREE.MeshBasicMaterial).opacity = pulse;
  });

  return (
    <>
      {/* Main sphere */}
      <mesh ref={meshRef} material={mat} position={[x, GROUND_Y + r, z]} castShadow>
        <sphereGeometry args={[r, 32, 32]} />
      </mesh>
      {/* Soft outer glow shell (BackSide trick — no extra lights needed) */}
      <mesh ref={glowRef} material={glowMat} position={[x, GROUND_Y + r, z]}>
        <sphereGeometry args={[r, 16, 16]} />
      </mesh>
    </>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 10, 5]} intensity={1.8} castShadow shadow-mapSize={[512, 512]} />
      <pointLight position={[-5, 4,  3]} intensity={3.5} color="#a78bfa" />
      <pointLight position={[ 5, 3, -3]} intensity={3.5} color="#34d399" />
      <pointLight position={[ 0, 7,  0]} intensity={2.0} color="#f9a8d4" />

      {ORBS.map((o, i) => (
        <GlowOrb key={i} {...o} />
      ))}

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, GROUND_Y, 0]} receiveShadow>
        <planeGeometry args={[14, 9]} />
        <shadowMaterial transparent opacity={0.08} />
      </mesh>

      <ContactShadows
        position={[0, GROUND_Y + 0.01, 0]}
        opacity={0.4}
        scale={12}
        blur={2.5}
        far={6}
        color="#4c1d95"
      />
    </>
  );
}

export function DiamondCrystalScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      shadows
      camera={{ position: [0, 0.4, 9], fov: 44 }}
      gl={{ alpha: true, antialias: true }}
      style={{ background: "transparent" }}
    >
      <Scene />
    </Canvas>
  );
}
