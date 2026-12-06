"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Float,
  Lightformer,
  MeshDistortMaterial,
  PerformanceMonitor,
  Sparkles,
} from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Group, Mesh } from "three";

const CLAY = "#dfe3eb";
const ACCENT = "#3b5bdb";
const CYAN = "#0e8fb0";
const VIOLET = "#6741d9";

/** One of the 5 "VPS" nodes riding an orbit. */
function Node({ radius, speed, offset, color, size, tilt }: {
  radius: number; speed: number; offset: number; color: string; size: number; tilt: number;
}) {
  const ref = useRef<Mesh>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime * speed + offset;
    if (!ref.current) return;
    ref.current.position.set(Math.cos(t) * radius, Math.sin(t) * radius * Math.sin(tilt), Math.sin(t) * radius * Math.cos(tilt));
    ref.current.rotation.y = t * 2;
  });
  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[size, 1]} />
      <meshStandardMaterial color={color} roughness={0.25} metalness={0.35} flatShading />
    </mesh>
  );
}

function Ring({ radius, tilt, color, thickness = 0.012 }: { radius: number; tilt: number; color: string; thickness?: number }) {
  return (
    <mesh rotation={[Math.PI / 2 - tilt, 0, 0]}>
      <torusGeometry args={[radius, thickness, 12, 160]} />
      <meshStandardMaterial color={color} roughness={0.4} metalness={0.2} transparent opacity={0.55} />
    </mesh>
  );
}

function Scene() {
  const group = useRef<Group>(null);
  const core = useRef<Mesh>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state, dt) => {
    const g = group.current;
    if (g) {
      g.rotation.y += (pointer.current.x * 0.5 - g.rotation.y) * Math.min(1, dt * 2.5);
      g.rotation.x += (pointer.current.y * 0.3 - g.rotation.x) * Math.min(1, dt * 2.5);
    }
    if (core.current) core.current.rotation.y += dt * 0.25;
  });

  const nodes = useMemo(
    () => [
      { radius: 1.75, speed: 0.55, offset: 0, color: ACCENT, size: 0.17, tilt: 0.45 },
      { radius: 1.75, speed: 0.55, offset: Math.PI, color: CLAY, size: 0.14, tilt: 0.45 },
      { radius: 2.25, speed: -0.38, offset: 1.2, color: CYAN, size: 0.13, tilt: -0.35 },
      { radius: 2.25, speed: -0.38, offset: 4.3, color: CLAY, size: 0.16, tilt: -0.35 },
      { radius: 2.7, speed: 0.26, offset: 2.4, color: VIOLET, size: 0.12, tilt: 0.9 },
    ],
    []
  );

  return (
    <group ref={group}>
      <Float speed={1.6} rotationIntensity={0.35} floatIntensity={0.8}>
        <mesh ref={core}>
          <icosahedronGeometry args={[1.05, 24]} />
          <MeshDistortMaterial color={CLAY} roughness={0.28} metalness={0.08} distort={0.32} speed={1.6} />
        </mesh>
        {/* inner glowing seed */}
        <mesh scale={0.32}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial color={ACCENT} emissive={ACCENT} emissiveIntensity={0.6} roughness={0.2} />
        </mesh>
      </Float>

      <Ring radius={1.75} tilt={0.45} color={ACCENT} />
      <Ring radius={2.25} tilt={-0.35} color={CYAN} thickness={0.009} />
      <Ring radius={2.7} tilt={0.9} color={VIOLET} thickness={0.008} />
      {nodes.map((n, i) => (
        <Node key={i} {...n} />
      ))}

      <Sparkles count={40} scale={[6, 5, 4]} size={2.2} speed={0.35} color={ACCENT} opacity={0.6} />
    </group>
  );
}

/** Lazy, self-pausing WebGL hero — stops rendering when scrolled off-screen. */
export default function Hero3D() {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [dpr, setDpr] = useState(1.5);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.01 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="pointer-events-none absolute -inset-x-[14%] -inset-y-[8%]">
      <Canvas
        dpr={[1, dpr]}
        frameloop={visible ? "always" : "never"}
        camera={{ position: [0, 0, 7.6], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(1.5)} />
        <ambientLight intensity={0.55} />
        <directionalLight position={[-4, 5, 5]} intensity={2.2} />
        <directionalLight position={[5, -3, -2]} intensity={0.6} color="#9fb2ff" />
        <Environment resolution={128}>
          <Lightformer form="rect" intensity={2.5} position={[-3, 3, 4]} scale={[6, 3, 1]} />
          <Lightformer form="rect" intensity={1.2} color="#bcc8ff" position={[4, -2, 3]} scale={[4, 4, 1]} />
          <Lightformer form="ring" intensity={1.5} color="#ffffff" position={[0, 4, -4]} scale={3} />
        </Environment>
        <Scene />
      </Canvas>
    </div>
  );
}
