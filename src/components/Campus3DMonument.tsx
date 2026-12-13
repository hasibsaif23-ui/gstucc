"use client";

import React, { Suspense, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Html, OrbitControls, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { Compass, Layers, RotateCcw, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface Landmark {
  id: string;
  code: string;
  label: string;
  subtitle: string;
  detail: string;
  position: [number, number, number];
  targetRotation: [number, number];
}

const LANDMARKS: Landmark[] = [
  {
    id: "overview",
    code: "00",
    label: "GSTU Career Club Orbit",
    subtitle: "Join & Grow With Us · Est. April 19, 2017",
    detail:
      "Interactive 3D crest inspired by the GSTUCC rising career vector, connecting six specialized schools and 500+ programs for future leaders.",
    position: [0, 2.25, 0],
    targetRotation: [0.22, -0.52],
  },
  {
    id: "entrepreneurship",
    code: "01",
    label: "Entrepreneurship & Corporate",
    subtitle: "Venture Creation & Industry Conferences",
    detail:
      "Delivering Entrepreneurship Fair 2026, Reformer 1.0 Case Competition, Future Founder Challenge, and direct corporate hiring sessions.",
    position: [-1.55, 1.9, 0.25],
    targetRotation: [0.16, 0.38],
  },
  {
    id: "skills",
    code: "02",
    label: "Skills, Debate & Spoken English",
    subtitle: "500+ Workshops & Presentation Contests",
    detail:
      "Powering Freshers’ Presentation Competition 2.0 & 3.0, Spoken English labs, Parliamentary Debate, AI Literacy 101, and CV Writing Clinics.",
    position: [0.05, 0.72, 1.15],
    targetRotation: [0.24, -0.15],
  },
  {
    id: "research",
    code: "03",
    label: "Research & Global Pathways",
    subtitle: "5,000+ Members · 3,000+ Alumni Bridge",
    detail:
      "Empowering academic publishing (Write to Publish), PhD & scholarship panels, and World Study Opportunities Fairs.",
    position: [1.5, 1.9, -0.35],
    targetRotation: [0.18, -1.0],
  },
];

function GSTUCCEmblemSculpture({
  activeLandmark,
  onSelectLandmark,
}: {
  activeLandmark: Landmark;
  onSelectLandmark: (landmark: Landmark) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  // Upward-curving trajectory ribbon directly modeled on the GSTUCC official arrow emblem
  const arrowCurve = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 48; i++) {
      const t = i / 48;
      const angle = -Math.PI * 0.78 + t * Math.PI * 1.45;
      const radius = 3.25 - t * 0.35;
      const y = -0.15 + Math.pow(t, 1.65) * 2.75;
      pts.push(new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius));
    }
    return new THREE.CatmullRomCurve3(pts);
  }, []);

  const tubeGeometry = useMemo(() => {
    return new THREE.TubeGeometry(arrowCurve, 64, 0.065, 14, false);
  }, [arrowCurve]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const [tx, ty] = activeLandmark.targetRotation;
    const pointerX = state.pointer.x * 0.12;
    const pointerY = state.pointer.y * 0.06;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      ty + pointerX,
      Math.min(1, delta * 3.2)
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      tx - pointerY,
      Math.min(1, delta * 3.2)
    );

    if (ringRef.current) {
      ringRef.current.rotation.y += delta * 0.16;
    }
  });

  // Six ascending structural prisms representing the 6 Career Club Schools / Pillars
  const pillars = [
    { x: -1.7, z: 0.45, h: 1.25, color: "#0f5c61" },
    { x: -0.95, z: -0.55, h: 1.65, color: "#eef4f4" },
    { x: -0.15, z: 0.35, h: 2.15, color: "#178a91" },
    { x: 0.75, z: -0.4, h: 1.85, color: "#eef4f4" },
    { x: 1.55, z: 0.2, h: 1.45, color: "#0f5c61" },
    { x: 0.25, z: -1.1, h: 1.35, color: "#d8e7e7" },
  ];

  return (
    <group ref={groupRef} position={[0, -0.75, 0]}>
      {/* Circular Institutional Plinth */}
      <mesh position={[0, -0.1, 0]} receiveShadow>
        <cylinderGeometry args={[3.4, 3.65, 0.22, 48]} />
        <meshStandardMaterial color="#0d1b26" roughness={0.55} metalness={0.3} />
      </mesh>
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.1, 2.95, 64]} />
        <meshStandardMaterial color="#0f5c61" transparent opacity={0.45} roughness={0.6} />
      </mesh>

      {/* Ascending Pillar Ensemble representing GSTUCC Wings */}
      {pillars.map((p, idx) => (
        <group key={`pillar-${idx}`} position={[p.x, p.h / 2, p.z]}>
          <RoundedBox args={[0.62, p.h, 0.62]} radius={0.05} castShadow receiveShadow>
            <meshStandardMaterial
              color={p.color}
              roughness={0.32}
              metalness={p.color === "#eef4f4" ? 0.12 : 0.4}
            />
          </RoundedBox>
          <mesh position={[0, p.h / 2 + 0.04, 0]}>
            <boxGeometry args={[0.66, 0.06, 0.66]} />
            <meshStandardMaterial
              color="#2dd4bf"
              emissive="#0f5c61"
              emissiveIntensity={0.6}
              roughness={0.3}
            />
          </mesh>
        </group>
      ))}

      {/* Central Illuminated Core Node */}
      <Float speed={1.8} rotationIntensity={0.2} floatIntensity={0.25}>
        <mesh position={[0, 2.55, 0]}>
          <octahedronGeometry args={[0.32, 0]} />
          <meshStandardMaterial
            color="#2dd4bf"
            emissive="#178a91"
            emissiveIntensity={0.8}
            metalness={0.6}
            roughness={0.2}
          />
        </mesh>
      </Float>

      {/* Upward-Curving Career Growth Trajectory Arrow (from GSTUCC logo) */}
      <mesh ref={ringRef} geometry={tubeGeometry}>
        <meshStandardMaterial
          color="#2dd4bf"
          emissive="#0f5c61"
          emissiveIntensity={0.7}
          roughness={0.25}
          metalness={0.75}
        />
      </mesh>

      {/* Secondary Outer Navy Crest Ring */}
      <mesh position={[0, 1.05, 0]} rotation={[Math.PI / 2.25, 0.14, 0]}>
        <torusGeometry args={[3.15, 0.025, 12, 96]} />
        <meshStandardMaterial color="#94a3b8" transparent opacity={0.42} metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Interactive 3D Hotspots */}
      {LANDMARKS.slice(1).map((lm) => {
        const isSelected = activeLandmark.id === lm.id;
        return (
          <group key={lm.id} position={lm.position}>
            <Float speed={2} rotationIntensity={0} floatIntensity={0.25}>
              <mesh
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectLandmark(lm);
                }}
              >
                <sphereGeometry args={[isSelected ? 0.16 : 0.12, 20, 20]} />
                <meshStandardMaterial
                  color={isSelected ? "#2dd4bf" : "#0f5c61"}
                  emissive={isSelected ? "#2dd4bf" : "#0f5c61"}
                  emissiveIntensity={isSelected ? 1.4 : 0.6}
                />
              </mesh>
            </Float>
            <Html distanceFactor={11} center style={{ pointerEvents: "auto" }}>
              <button
                type="button"
                onClick={() => onSelectLandmark(lm)}
                aria-label={`${lm.code} ${lm.label}`}
                className={cn(
                  "cursor-pointer whitespace-nowrap rounded-full border px-2 py-0.5 sm:px-2.5 sm:py-1 text-[10px] font-mono font-semibold shadow-lg backdrop-blur-md transition-all",
                  isSelected
                    ? "border-teal-300 bg-[#0f5c61] text-white scale-105"
                    : "border-white/30 bg-[#091219]/90 text-teal-100 hover:border-teal-300"
                )}
              >
                <span>{lm.code}</span>
                <span className="hidden sm:inline">
                  {" · "}
                  {lm.id === "skills" ? "Skills & Debate" : lm.label.split("&")[0].trim()}
                </span>
              </button>
            </Html>
          </group>
        );
      })}
    </group>
  );
}

const emptySubscribe = () => () => {};

function useClient3DCapability() {
  return useSyncExternalStore(
    emptySubscribe,
    () => {
      try {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
        const canvas = document.createElement("canvas");
        return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
      } catch {
        return false;
      }
    },
    () => false
  );
}

export function Campus3DMonument() {
  const [selected, setSelected] = useState<Landmark>(LANDMARKS[0]);
  const [userMode2D, setUserMode2D] = useState<boolean | null>(null);
  const canRender3D = useClient3DCapability();

  const showInteractive3D = canRender3D && !(userMode2D ?? false);

  return (
    <div className="flex flex-col w-full min-w-0 max-w-full overflow-hidden rounded-3xl border border-teal-500/25 bg-[#081118]/95 shadow-[0_24px_80px_-20px_rgba(15,92,97,0.45)]">
      {/* Unobstructed Interactive 3D / Group View Stage */}
      <div className="relative h-[260px] sm:h-[325px] lg:h-[365px] w-full overflow-hidden">
        <div className="absolute top-3 left-3 right-3 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
          <div className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#091219]/85 px-2.5 sm:px-3 py-1 text-[10px] sm:text-[11px] font-mono text-teal-200 backdrop-blur-md">
            <Sparkles className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-teal-400 shrink-0" />
            <span>{showInteractive3D ? "Interactive 3D · GSTUCC Crest" : "Club Community Showcase"}</span>
          </div>

          <div className="pointer-events-auto flex items-center gap-1.5">
            {selected.id !== "overview" && (
              <button
                type="button"
                onClick={() => setSelected(LANDMARKS[0])}
                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#091219]/85 px-2.5 sm:px-3 py-1 text-[10px] sm:text-[11px] font-mono text-slate-200 hover:border-teal-400 hover:text-white transition-colors backdrop-blur-md cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
            )}
            <button
              type="button"
              onClick={() => setUserMode2D((prev) => !(prev ?? false))}
              className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#091219]/85 px-2.5 sm:px-3 py-1 text-[10px] sm:text-[11px] font-mono text-slate-200 hover:border-teal-400 hover:text-white transition-colors backdrop-blur-md cursor-pointer"
            >
              <Layers className="h-3 w-3 text-teal-400" />
              <span>{showInteractive3D ? "Photo View" : "3D Emblem"}</span>
            </button>
          </div>
        </div>

        {showInteractive3D ? (
          <Suspense
            fallback={
              <div className="flex h-full items-center justify-center text-sm font-mono text-teal-200">
                Loading GSTUCC Interactive 3D Scene...
              </div>
            }
          >
            <Canvas shadows camera={{ position: [5.8, 3.2, 6.7], fov: 38 }} dpr={[1, 1.75]}>
              <color attach="background" args={["#081118"]} />
              <fog attach="fog" args={["#081118", 10, 22]} />
              <ambientLight intensity={0.75} />
              <directionalLight position={[6, 8, 5]} intensity={1.8} castShadow color="#ffffff" />
              <pointLight position={[-4, 3, -3]} intensity={1.2} color="#2dd4bf" />
              <Environment preset="city" />
              <GSTUCCEmblemSculpture activeLandmark={selected} onSelectLandmark={setSelected} />
              <OrbitControls
                enableZoom={false}
                enablePan={false}
                minPolarAngle={Math.PI / 4}
                maxPolarAngle={Math.PI / 2.2}
              />
            </Canvas>
          </Suspense>
        ) : (
          <div className="relative h-full w-full">
            <Image
              src="/images/events/club_banner_group.webp"
              alt="GSTU Career Club Members and Advisory Council Assembly"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover opacity-90"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#081118] via-[#081118]/20 to-transparent" />
          </div>
        )}
      </div>

      {/* Docked Landmark Selector + Info Panel */}
      <div className="relative z-20 border-t border-white/10 bg-[#091219]/95 p-4 text-white">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-widest text-teal-300">
              {selected.code} · {selected.subtitle}
            </p>
            <h3 className="mt-0.5 font-[family-name:var(--font-lexend)] text-sm sm:text-base font-semibold text-white">
              {selected.label}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">{selected.detail}</p>
          </div>
          <Compass className="h-5 w-5 text-teal-400 shrink-0 mt-0.5" />
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {LANDMARKS.map((lm) => {
            const active = lm.id === selected.id;
            return (
              <button
                key={lm.id}
                type="button"
                onClick={() => setSelected(lm)}
                className={cn(
                  "cursor-pointer rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition-all",
                  active
                    ? "bg-[#0f5c61] text-white ring-1 ring-teal-300"
                    : "bg-white/8 text-slate-300 hover:bg-white/15 hover:text-white"
                )}
              >
                {lm.code} · {lm.id === "overview" ? "Overview" : lm.id === "skills" ? "Skills & Debate" : lm.label.split("&")[0].trim()}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
