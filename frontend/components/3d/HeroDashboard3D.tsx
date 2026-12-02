"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import {
  PALETTE,
  StudioLighting,
  useIntersectionActive,
  usePrefersReducedMotion,
  useWebGLSupport,
} from "./ScenePrimitives";
import { SceneFallback } from "./SceneFallback";

function DashboardSceneContent({
  hoveredWidget,
  setHoveredWidget,
}: {
  hoveredWidget: string | null;
  setHoveredWidget: (id: string | null) => void;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const occRef = useRef<THREE.Group>(null);
  const payRef = useRef<THREE.Group>(null);
  const notifRef = useRef<THREE.Group>(null);
  const barRefs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame((state, delta) => {
    if (!rootRef.current) return;
    // Controlled pointer parallax around an intentional 3D isometric resting angle
    const targetRotY = -0.12 + THREE.MathUtils.clamp(state.pointer.x * 0.1, -0.1, 0.1);
    const targetRotX = 0.06 + THREE.MathUtils.clamp(-state.pointer.y * 0.07, -0.08, 0.08);

    rootRef.current.rotation.y = THREE.MathUtils.lerp(
      rootRef.current.rotation.y,
      targetRotY,
      Math.min(1, delta * 3.5)
    );
    rootRef.current.rotation.x = THREE.MathUtils.lerp(
      rootRef.current.rotation.x,
      targetRotX,
      Math.min(1, delta * 3.5)
    );

    // Gentle idle float
    const t = state.clock.elapsedTime;
    rootRef.current.position.y = Math.sin(t * 0.9) * 0.04;

    // Hover elevation for floating widgets
    if (occRef.current) {
      const targetZ = hoveredWidget === "occupancy" ? 0.55 : 0.35;
      occRef.current.position.z = THREE.MathUtils.lerp(
        occRef.current.position.z,
        targetZ,
        Math.min(1, delta * 6)
      );
    }
    if (payRef.current) {
      const targetZ = hoveredWidget === "payment" ? 0.58 : 0.38;
      payRef.current.position.z = THREE.MathUtils.lerp(
        payRef.current.position.z,
        targetZ,
        Math.min(1, delta * 6)
      );
    }
    if (notifRef.current) {
      const targetZ = hoveredWidget === "activity" ? 0.52 : 0.32;
      notifRef.current.position.z = THREE.MathUtils.lerp(
        notifRef.current.position.z,
        targetZ,
        Math.min(1, delta * 6)
      );
    }

    // Subtle bar breathing
    barRefs.current.forEach((bar, idx) => {
      if (!bar) return;
      const baseScale = 1 + Math.sin(t * 1.4 + idx * 0.55) * 0.04;
      bar.scale.y = THREE.MathUtils.lerp(bar.scale.y, baseScale, delta * 4);
    });
  });

  const barHeights = [0.45, 0.72, 0.58, 0.88, 0.78, 0.95];

  return (
    <group ref={rootRef} position={[0, 0, 0]} rotation={[0.06, -0.12, 0]}>
      {/* Outer Metallic Bezel */}
      <RoundedBox args={[5.54, 3.34, 0.12]} radius={0.16} smoothness={4} position={[0, 0, -0.04]}>
        <meshStandardMaterial color={PALETTE.navy} roughness={0.3} metalness={0.35} />
      </RoundedBox>

      {/* Main Dashboard Panel */}
      <RoundedBox args={[5.4, 3.2, 0.14]} radius={0.14} smoothness={4}>
        <meshStandardMaterial
          color={PALETTE.white}
          roughness={0.32}
          metalness={0.04}
        />
      </RoundedBox>

      {/* Left Sidebar */}
      <RoundedBox
        args={[1.05, 2.96, 0.16]}
        radius={0.1}
        smoothness={4}
        position={[-2.06, 0, 0.02]}
      >
        <meshStandardMaterial
          color={PALETTE.navy}
          roughness={0.45}
          metalness={0.1}
        />
      </RoundedBox>

      {/* Sidebar Nav Pills */}
      {[0.85, 0.45, 0.05, -0.35, -0.75].map((y, i) => (
        <RoundedBox
          key={y}
          args={[0.78, 0.22, 0.04]}
          radius={0.04}
          smoothness={3}
          position={[-2.06, y, 0.1]}
        >
          <meshStandardMaterial
            color={i === 0 ? PALETTE.blue : PALETTE.deepBlue}
            roughness={0.4}
          />
        </RoundedBox>
      ))}

      {/* Top Navigation Bar */}
      <RoundedBox
        args={[4.0, 0.36, 0.06]}
        radius={0.06}
        smoothness={3}
        position={[0.56, 1.28, 0.08]}
      >
        <meshStandardMaterial color={PALETTE.lightBlue} roughness={0.5} />
      </RoundedBox>

      {/* Center Analytics Chart Panel */}
      <RoundedBox
        args={[3.9, 1.65, 0.08]}
        radius={0.1}
        smoothness={4}
        position={[0.56, -0.45, 0.08]}
      >
        <meshStandardMaterial color={PALETTE.ivory} roughness={0.5} />
      </RoundedBox>

      {/* 3D Analytics Bars */}
      {barHeights.map((h, i) => (
        <mesh
          key={i}
          ref={(el) => {
            barRefs.current[i] = el;
          }}
          position={[-0.75 + i * 0.48, -0.95 + h * 0.45, 0.18]}
        >
          <boxGeometry args={[0.26, h, 0.16]} />
          <meshStandardMaterial
            color={i === barHeights.length - 1 ? PALETTE.blue : PALETTE.skyBlue}
            roughness={0.35}
            metalness={0.12}
          />
        </mesh>
      ))}

      {/* Floating Occupancy Widget (Top Left) */}
      <group
        ref={occRef}
        position={[-2.35, 1.35, 0.35]}
        onPointerOver={() => setHoveredWidget("occupancy")}
        onPointerOut={() => setHoveredWidget(null)}
      >
        <RoundedBox args={[1.65, 0.92, 0.12]} radius={0.1} smoothness={4}>
          <meshStandardMaterial
            color={hoveredWidget === "occupancy" ? PALETTE.lightBlue : PALETTE.white}
            roughness={0.3}
            metalness={0.08}
          />
        </RoundedBox>
        {/* 3D Occupancy Ring */}
        <mesh position={[-0.42, 0, 0.08]}>
          <torusGeometry args={[0.22, 0.055, 16, 36]} />
          <meshStandardMaterial color={PALETTE.blue} roughness={0.3} metalness={0.15} />
        </mesh>
        {/* 3D Stat Bars */}
        <RoundedBox args={[0.62, 0.1, 0.04]} radius={0.02} smoothness={2} position={[0.28, 0.12, 0.08]}>
          <meshStandardMaterial color={PALETTE.navy} roughness={0.4} />
        </RoundedBox>
        <RoundedBox args={[0.45, 0.08, 0.04]} radius={0.02} smoothness={2} position={[0.2, -0.1, 0.08]}>
          <meshStandardMaterial color={PALETTE.skyBlue} roughness={0.4} />
        </RoundedBox>
      </group>

      {/* Floating Payment Statistics (Bottom Right) */}
      <group
        ref={payRef}
        position={[2.3, -1.15, 0.38]}
        onPointerOver={() => setHoveredWidget("payment")}
        onPointerOut={() => setHoveredWidget(null)}
      >
        <RoundedBox args={[1.75, 0.95, 0.12]} radius={0.1} smoothness={4}>
          <meshStandardMaterial
            color={hoveredWidget === "payment" ? PALETTE.lightBlue : PALETTE.white}
            roughness={0.3}
            metalness={0.08}
          />
        </RoundedBox>
        {/* 3D Mini Payment Bars */}
        {[0.24, 0.36, 0.48, 0.38].map((h, idx) => (
          <RoundedBox
            key={idx}
            args={[0.14, h, 0.05]}
            radius={0.02}
            smoothness={2}
            position={[-0.48 + idx * 0.24, -0.18 + h / 2, 0.08]}
          >
            <meshStandardMaterial
              color={idx === 2 ? PALETTE.emerald : PALETTE.blue}
              roughness={0.35}
            />
          </RoundedBox>
        ))}
        <RoundedBox args={[0.32, 0.14, 0.04]} radius={0.03} smoothness={2} position={[0.52, 0.18, 0.08]}>
          <meshStandardMaterial color={PALETTE.emerald} roughness={0.35} />
        </RoundedBox>
      </group>

      {/* Activity Notification Panel (Top Right) */}
      <group
        ref={notifRef}
        position={[2.35, 1.1, 0.32]}
        onPointerOver={() => setHoveredWidget("activity")}
        onPointerOut={() => setHoveredWidget(null)}
      >
        <RoundedBox args={[1.7, 0.88, 0.12]} radius={0.1} smoothness={4}>
          <meshStandardMaterial
            color={hoveredWidget === "activity" ? PALETTE.lightBlue : PALETTE.cream}
            roughness={0.35}
            metalness={0.05}
          />
        </RoundedBox>
        {/* 3D Notification Rows */}
        {[0.18, -0.14].map((y, idx) => (
          <group key={y} position={[0, y, 0.08]}>
            <mesh position={[-0.56, 0, 0]}>
              <sphereGeometry args={[0.06, 16, 16]} />
              <meshStandardMaterial color={idx === 0 ? PALETTE.blue : PALETTE.emerald} />
            </mesh>
            <RoundedBox args={[0.95, 0.11, 0.04]} radius={0.02} smoothness={2} position={[0.1, 0, 0]}>
              <meshStandardMaterial color={PALETTE.navy} roughness={0.4} />
            </RoundedBox>
          </group>
        ))}
      </group>
    </group>
  );
}

export default function HeroDashboard3D() {
  const { ref, isActive } = useIntersectionActive("300px 0px");
  const reducedMotion = usePrefersReducedMotion();
  const webglSupported = useWebGLSupport();
  const [hoveredWidget, setHoveredWidget] = useState<string | null>(null);

  if (!webglSupported || reducedMotion) {
    return (
      <SceneFallback
        title="AskEase Workspace Overview"
        subtitle="Unified accommodation operations dashboard"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-[#E5E7EB] bg-white p-4">
            <p className="text-xs font-medium text-[#64748B]">Occupancy</p>
            <p className="mt-1 text-2xl font-bold text-[#10264A]">92.4%</p>
            <p className="mt-1 text-xs text-[#2457A7]">+4.2% this month</p>
          </div>
          <div className="rounded-xl border border-[#E5E7EB] bg-white p-4">
            <p className="text-xs font-medium text-[#64748B]">Collections</p>
            <p className="mt-1 text-2xl font-bold text-[#10264A]">96.8%</p>
            <p className="mt-1 text-xs text-[#10B981]">On-time ledger</p>
          </div>
          <div className="rounded-xl border border-[#E5E7EB] bg-white p-4">
            <p className="text-xs font-medium text-[#64748B]">Live Activity</p>
            <p className="mt-1 text-lg font-bold text-[#10264A]">
              3 Check-ins Today
            </p>
            <p className="mt-1 text-xs text-[#2457A7]">2 Verifications Clear</p>
          </div>
        </div>
      </SceneFallback>
    );
  }

  return (
    <div
      ref={ref}
      className="relative h-[360px] w-full overflow-hidden rounded-2xl border border-[#E5E7EB] bg-gradient-to-b from-[#FFFFFF] via-[#EFF6FF] to-[#EAF1FC]/50 shadow-sm sm:h-[440px]"
    >
      {isActive ? (
        <Canvas
          camera={{ position: [0, 0.25, 6.2], fov: 38 }}
          dpr={[1, 1.75]}
          gl={{ antialias: true, powerPreference: "high-performance" }}
        >
          <StudioLighting intensity={1.1} />
          <DashboardSceneContent
            hoveredWidget={hoveredWidget}
            setHoveredWidget={setHoveredWidget}
          />
          <ContactShadows
            position={[0, -2.0, 0]}
            opacity={0.28}
            scale={10}
            blur={2.4}
            far={4}
            color="#10264A"
          />
        </Canvas>
      ) : (
        <div className="flex h-full items-center justify-center text-xs text-[#64748B]">
          Interactive 3D Workspace
        </div>
      )}

      {/* Crisp Aesthetic HUD Callouts */}
      <div className="pointer-events-none absolute top-3 left-3 flex flex-wrap gap-2">
        <div
          className={`rounded-xl border px-3 py-1.5 backdrop-blur-xs transition-all duration-200 ${
            hoveredWidget === "occupancy"
              ? "border-[#2457A7] bg-[#EAF1FC]/95 shadow-xs"
              : "border-[#E5E7EB] bg-white/90"
          }`}
        >
          <p className="text-[9px] font-semibold tracking-wider text-[#64748B] uppercase">
            Occupancy
          </p>
          <p className="text-xs font-bold text-[#10264A]">92.4% · +4.2%</p>
        </div>
        <div
          className={`rounded-xl border px-3 py-1.5 backdrop-blur-xs transition-all duration-200 ${
            hoveredWidget === "payment"
              ? "border-[#2457A7] bg-[#EAF1FC]/95 shadow-xs"
              : "border-[#E5E7EB] bg-white/90"
          }`}
        >
          <p className="text-[9px] font-semibold tracking-wider text-[#64748B] uppercase">
            Collections
          </p>
          <p className="text-xs font-bold text-[#10264A]">96.8% On-Time</p>
        </div>
      </div>

      <div
        className={`pointer-events-none absolute top-3 right-3 hidden rounded-xl border px-3 py-1.5 backdrop-blur-xs transition-all duration-200 sm:block ${
          hoveredWidget === "activity"
            ? "border-[#2457A7] bg-[#EAF1FC]/95 shadow-xs"
            : "border-[#E5E7EB] bg-white/90"
        }`}
      >
        <p className="text-[9px] font-semibold tracking-wider text-[#64748B] uppercase">
          Live Activity
        </p>
        <p className="text-xs font-bold text-[#10264A]">3 Check-ins Today</p>
      </div>

      <div className="pointer-events-none absolute bottom-3 left-4 flex items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white/90 px-3 py-1.5 text-[11px] font-medium text-[#10264A] backdrop-blur-xs">
        <span className="h-2 w-2 rounded-full bg-[#2457A7]" />
        Move pointer to explore 3D workspace
      </div>
    </div>
  );
}
