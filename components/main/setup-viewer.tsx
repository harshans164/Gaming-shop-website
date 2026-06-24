"use client";

import { OrbitControls } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { motion } from "framer-motion";
import { useMemo, useRef, useState } from "react";
import type { Mesh } from "three";

import { slideInFromLeft, slideInFromRight, slideInFromTop } from "@/lib/motion";

type SetupPreset = {
  accent: string;
  glow: string;
  screen: string;
  desktop: string;
  tower: string;
  seat: string;
};

const PRESETS: Record<string, SetupPreset> = {
  arena: {
    accent: "#ff8a3d",
    glow: "#ffd36f",
    screen: "#7de2d1",
    desktop: "#10202d",
    tower: "#162a39",
    seat: "#1c3342",
  },
  stealth: {
    accent: "#57b8ff",
    glow: "#91fff0",
    screen: "#98f5ff",
    desktop: "#0d1821",
    tower: "#14222d",
    seat: "#1d2b35",
  },
  ember: {
    accent: "#ff6a5b",
    glow: "#ffcf7d",
    screen: "#ffc857",
    desktop: "#22151a",
    tower: "#301d23",
    seat: "#3a2328",
  },
};

const PRESET_LABELS = [
  { id: "arena", name: "Arena Core" },
  { id: "stealth", name: "Stealth Blue" },
  { id: "ember", name: "Solar Ember" },
] as const;

function SetupModel({ preset }: { preset: SetupPreset }) {
  const orbRef = useRef<Mesh | null>(null);

  useFrame((state, delta) => {
    if (orbRef.current) {
      orbRef.current.rotation.y += delta * 0.8;
      orbRef.current.position.y = 1.8 + Math.sin(state.clock.elapsedTime * 1.6) * 0.05;
    }
  });

  return (
    <group position={[0, -0.6, 0]} rotation={[0, -0.32, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.72, 0]} receiveShadow>
        <circleGeometry args={[3.2, 48]} />
        <meshStandardMaterial color="#09131b" roughness={1} metalness={0.1} />
      </mesh>

      <mesh position={[0, -0.1, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.6, 0.14, 1.15]} />
        <meshStandardMaterial color={preset.desktop} metalness={0.35} roughness={0.55} />
      </mesh>

      <mesh position={[0, 0.78, -0.28]} castShadow>
        <boxGeometry args={[1.15, 0.74, 0.06]} />
        <meshStandardMaterial color="#182734" metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.78, -0.245]}>
        <boxGeometry args={[1.02, 0.6, 0.02]} />
        <meshStandardMaterial
          color={preset.screen}
          emissive={preset.screen}
          emissiveIntensity={0.8}
          metalness={0.2}
          roughness={0.15}
        />
      </mesh>
      <mesh position={[0, 0.29, -0.28]} castShadow>
        <boxGeometry args={[0.13, 0.48, 0.08]} />
        <meshStandardMaterial color="#203240" metalness={0.45} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.02, -0.28]} castShadow>
        <boxGeometry args={[0.46, 0.05, 0.22]} />
        <meshStandardMaterial color="#203240" metalness={0.45} roughness={0.55} />
      </mesh>

      <mesh position={[0.05, 0.04, 0.18]} castShadow>
        <boxGeometry args={[0.88, 0.05, 0.28]} />
        <meshStandardMaterial color={preset.accent} emissive={preset.accent} emissiveIntensity={0.22} />
      </mesh>

      <mesh position={[0.76, 0.04, 0.26]} castShadow>
        <boxGeometry args={[0.18, 0.035, 0.26]} />
        <meshStandardMaterial color={preset.glow} emissive={preset.glow} emissiveIntensity={0.16} />
      </mesh>

      <mesh position={[-1, 0.34, -0.06]} castShadow>
        <boxGeometry args={[0.36, 0.92, 0.72]} />
        <meshStandardMaterial color={preset.tower} metalness={0.55} roughness={0.45} />
      </mesh>
      <mesh position={[-0.87, 0.5, 0.31]}>
        <boxGeometry args={[0.06, 0.42, 0.02]} />
        <meshStandardMaterial
          color={preset.accent}
          emissive={preset.accent}
          emissiveIntensity={0.7}
          roughness={0.2}
        />
      </mesh>

      <mesh position={[0, -0.35, 0.65]} castShadow>
        <boxGeometry args={[0.56, 0.1, 0.56]} />
        <meshStandardMaterial color={preset.seat} metalness={0.3} roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.08, 0.84]} castShadow>
        <boxGeometry args={[0.48, 0.74, 0.12]} />
        <meshStandardMaterial color={preset.seat} metalness={0.28} roughness={0.62} />
      </mesh>

      <mesh ref={orbRef} position={[1.15, 1.8, -0.1]}>
        <torusGeometry args={[0.22, 0.035, 16, 64]} />
        <meshStandardMaterial
          color={preset.glow}
          emissive={preset.glow}
          emissiveIntensity={0.9}
          metalness={0.5}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}

function SetupCanvas({ preset }: { preset: SetupPreset }) {
  return (
    <Canvas
      dpr={[1, 1.25]}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [2.65, 1.55, 2.55], fov: 34 }}
      className="h-full w-full"
    >
      <color attach="background" args={["#08131b"]} />
      <ambientLight intensity={1.15} />
      <directionalLight position={[4, 6, 4]} intensity={1.2} color={preset.glow} />
      <pointLight position={[-2, 2, 2]} intensity={0.9} color={preset.accent} />
      <SetupModel preset={preset} />
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        target={[0, 0.28, 0]}
        minPolarAngle={Math.PI / 3.3}
        maxPolarAngle={Math.PI / 2.15}
        minAzimuthAngle={-1}
        maxAzimuthAngle={0.35}
        dampingFactor={0.12}
        rotateSpeed={0.75}
        enableDamping
      />
    </Canvas>
  );
}

export const SetupViewer = () => {
  const [activePreset, setActivePreset] = useState<keyof typeof PRESETS>("arena");
  const preset = useMemo(() => PRESETS[activePreset], [activePreset]);

  return (
    <section id="setup-viewer" className="relative px-6 py-24">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        <motion.div variants={slideInFromLeft(0.2)} initial="hidden" animate="visible">
          <motion.div
            variants={slideInFromTop}
            className="Welcome-box border border-[var(--border-accent)] bg-[rgba(9,23,33,0.36)] px-[12px] py-[8px]"
          >
            <span className="Welcome-text text-[13px]">Interactive setup viewer</span>
          </motion.div>

          <h2 className="mt-6 text-4xl font-bold text-white md:text-5xl">
            Rotate a{" "}
            <span className="bg-gradient-to-r from-[#ff8a3d] via-[#ffd36f] to-[#7de2d1] bg-clip-text text-transparent">
              live desk build
            </span>{" "}
            without slowing the page down.
          </h2>

          <p className="mt-5 max-w-xl text-lg text-[var(--text-muted)]">
            This viewer uses lightweight 3D geometry, smooth drag controls, and compact
            lighting so it stays responsive. For a real catalog later, we can swap this
            out for actual product models or full custom setup scenes.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {PRESET_LABELS.map((option) => {
              const isActive = activePreset === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setActivePreset(option.id)}
                  className={[
                    "rounded-full border px-4 py-2 text-sm transition",
                    isActive
                      ? "border-[var(--border-accent)] bg-[rgba(255,138,61,0.12)] text-white"
                      : "border-[var(--border-soft)] bg-[rgba(8,18,27,0.52)] text-[var(--text-muted)] hover:text-white",
                  ].join(" ")}
                >
                  {option.name}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              "Drag left or right to orbit the setup.",
              "Preset themes recolor the battlestation instantly.",
              "Built with simple meshes to stay butter smooth.",
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-[var(--border-soft)] bg-[rgba(8,18,27,0.52)] px-4 py-4 text-sm text-[var(--text-muted)]"
              >
                {item}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          variants={slideInFromRight(0.25)}
          initial="hidden"
          animate="visible"
          className="rounded-[32px] border border-[var(--border-soft)] bg-[rgba(8,18,27,0.76)] p-4 shadow-[0_20px_50px_rgba(1,8,14,0.28)]"
        >
          <div className="mb-3 flex items-center justify-between px-2">
            <div>
              <div className="text-sm uppercase tracking-[0.24em] text-[var(--text-soft)]">
                3D preview bay
              </div>
              <div className="text-lg font-semibold text-white">Orbital Desk Rig</div>
            </div>
            <div className="rounded-full border border-[var(--border-accent)] px-3 py-1 text-xs uppercase tracking-[0.18em] text-[#ffd36f]">
              drag to rotate
            </div>
          </div>

          <div className="h-[440px] overflow-hidden rounded-[24px] border border-[var(--border-soft)] bg-[#08131b] cursor-grab active:cursor-grabbing touch-none">
            <SetupCanvas preset={preset} />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
