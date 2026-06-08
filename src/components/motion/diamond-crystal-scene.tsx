"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import * as THREE from "three";

const GROUND_Y = -1.65;
const BOUNCE_HEIGHT = 2.4;

const ORBS = [
  { x: -2.4, z: 0.2, r: 0.32, color: "#7c3aed", emissive: "#5b21b6", phase: 0, speed: 2.1 },
  { x: -1.5, z: -0.8, r: 0.26, color: "#a855f7", emissive: "#7c3aed", phase: 0.6, speed: 2.5 },
  { x: -0.5, z: 0.6, r: 0.3, color: "#8b5cf6", emissive: "#6d28d9", phase: 1.2, speed: 1.9 },
  { x: 0.4, z: -0.3, r: 0.28, color: "#c084fc", emissive: "#9333ea", phase: 0.3, speed: 2.3 },
  { x: 1.3, z: 0.5, r: 0.34, color: "#7c3aed", emissive: "#4c1d95", phase: 1.8, speed: 2.0 },
  { x: 2.2, z: -0.4, r: 0.27, color: "#d946ef", emissive: "#a21caf", phase: 0.9, speed: 2.6 },
  { x: -1.8, z: 1.0, r: 0.24, color: "#a78bfa", emissive: "#7c3aed", phase: 2.2, speed: 2.4 },
  { x: -0.2, z: -1.0, r: 0.29, color: "#9333ea", emissive: "#6b21a8", phase: 1.5, speed: 2.2 },
  { x: 0.9, z: 1.1, r: 0.25, color: "#e879f9", emissive: "#c026d3", phase: 0.4, speed: 2.7 },
  { x: 1.8, z: -1.0, r: 0.31, color: "#8b5cf6", emissive: "#5b21b6", phase: 2.6, speed: 1.8 },
  { x: -2.8, z: -0.6, r: 0.22, color: "#c4b5fd", emissive: "#8b5cf6", phase: 1.1, speed: 2.5 },
  { x: 2.7, z: 0.7, r: 0.23, color: "#a855f7", emissive: "#7e22ce", phase: 2.0, speed: 2.3 },
  { x: 0, z: 0, r: 0.35, color: "#7c3aed", emissive: "#581c87", phase: 0.8, speed: 2.0 },
  { x: -0.9, z: 0.3, r: 0.21, color: "#ddd6fe", emissive: "#a78bfa", phase: 2.4, speed: 2.8 },
] as const;

function BouncingOrb({
  x,
  z,
  r,
  color,
  emissive,
  phase,
  speed,
}: (typeof ORBS)[number]) {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!mesh.current) return;
    const t = state.clock.elapsedTime;

    const raw = Math.sin(t * speed + phase);
    const bounce = Math.abs(raw);
    const y = GROUND_Y + r + bounce * BOUNCE_HEIGHT;

    mesh.current.position.y = y;
    mesh.current.rotation.y += 0.012;
    mesh.current.rotation.x += 0.006;

    const nearGround = bounce < 0.12;
    const squash = nearGround ? 0.72 + bounce * 2.3 : 1;
    const stretch = nearGround ? 1.18 - bounce * 1.5 : 1;
    mesh.current.scale.set(stretch, squash, stretch);
  });

  return (
    <mesh ref={mesh} position={[x, GROUND_Y + r, z]} castShadow>
      <icosahedronGeometry args={[r, 1]} />
      <meshStandardMaterial
        color={color}
        emissive={emissive}
        emissiveIntensity={0.35}
        roughness={0.2}
        metalness={0.75}
        flatShading
      />
    </mesh>
  );
}

function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, GROUND_Y, 0]} receiveShadow>
      <planeGeometry args={[12, 8]} />
      <shadowMaterial transparent opacity={0.12} />
    </mesh>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.65} />
      <directionalLight position={[4, 8, 5]} intensity={1.8} castShadow shadow-mapSize={[512, 512]} />
      <pointLight position={[-4, 3, 2]} intensity={2.5} color="#d946ef" />
      <pointLight position={[4, 2, -2]} intensity={2.5} color="#22d3ee" />
      <pointLight position={[0, 4, 0]} intensity={2} color="#a855f7" />

      {ORBS.map((orb, i) => (
        <BouncingOrb key={i} {...orb} />
      ))}

      <Ground />

      <ContactShadows
        position={[0, GROUND_Y + 0.01, 0]}
        opacity={0.45}
        scale={12}
        blur={2.5}
        far={5}
        color="#7c3aed"
      />
    </>
  );
}

export function DiamondCrystalScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      shadows
      camera={{ position: [0, 0.8, 7.5], fov: 48 }}
      gl={{ alpha: true, antialias: true }}
      style={{ background: "transparent", overflow: "visible" }}
    >
      <Scene />
    </Canvas>
  );
}
