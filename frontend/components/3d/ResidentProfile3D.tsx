"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import {
  PALETTE,
  StudioLighting,
  useIntersectionActive,
  usePrefersReducedMotion,
  useWebGLSupport,
} from "./ScenePrimitives";
import { SceneFallback } from "./SceneFallback";

function ResidentCardsScene({
  hovered,
  setHovered,
}: {
  hovered: string | null;
  setHovered: (id: string | null) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const targetY = THREE.MathUtils.clamp(state.pointer.x * 0.08, -0.09, 0.09);
    const targetX = THREE.MathUtils.clamp(-state.pointer.y * 0.06, -0.07, 0.07);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetY,
      delta * 3.5
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetX,
      delta * 3.5
    );
  });

  return (
    <group ref={groupRef}>
      {/* Main Profile Card */}
      <group
        position={[0, 0.1, hovered === "main" ? 0.25 : 0]}
        onPointerOver={() => setHovered("main")}
        onPointerOut={() => setHovered(null)}
      >
        <RoundedBox args={[3.2, 2.0, 0.12]} radius={0.1} smoothness={4}>
          <meshStandardMaterial color={PALETTE.white} roughness={0.4} />
        </RoundedBox>
        <RoundedBox args={[2.8, 0.28, 0.04]} radius={0.04} smoothness={3} position={[0, 0.65, 0.07]}>
          <meshStandardMaterial color={PALETTE.navy} roughness={0.4} />
        </RoundedBox>
        <RoundedBox args={[1.25, 0.72, 0.04]} radius={0.05} smoothness={3} position={[-0.72, -0.15, 0.07]}>
          <meshStandardMaterial color={PALETTE.lightBlue} roughness={0.45} />
        </RoundedBox>
        <RoundedBox args={[1.25, 0.72, 0.04]} radius={0.05} smoothness={3} position={[0.72, -0.15, 0.07]}>
          <meshStandardMaterial color={PALETTE.lightBlue} roughness={0.45} />
        </RoundedBox>
      </group>

      {/* Floating Document Layer */}
      <group
        position={[-1.45, -0.85, hovered === "doc" ? 0.55 : 0.35]}
        onPointerOver={() => setHovered("doc")}
        onPointerOut={() => setHovered(null)}
      >
        <RoundedBox args={[1.65, 0.78, 0.1]} radius={0.08} smoothness={4}>
          <meshStandardMaterial color={PALETTE.cream} roughness={0.45} />
        </RoundedBox>
      </group>

      {/* Floating Room Assignment Layer */}
      <group
        position={[1.45, 0.9, hovered === "room" ? 0.55 : 0.35]}
        onPointerOver={() => setHovered("room")}
        onPointerOut={() => setHovered(null)}
      >
        <RoundedBox args={[1.65, 0.78, 0.1]} radius={0.08} smoothness={4}>
          <meshStandardMaterial color={PALETTE.lightBlue} roughness={0.4} />
        </RoundedBox>
      </group>
    </group>
  );
}

export default function ResidentProfile3D() {
  const { ref, isActive } = useIntersectionActive("260px 0px");
  const reducedMotion = usePrefersReducedMotion();
  const webglSupported = useWebGLSupport();
  const [hovered, setHovered] = useState<string | null>(null);

  if (!webglSupported || reducedMotion) {
    return (
      <SceneFallback title="Resident Directory" subtitle="Demo Profiles">
        <div className="space-y-2">
          <div className="rounded-xl border border-[#E5E7EB] bg-white p-3">
            <p className="text-xs font-bold text-[#10264A]">Resident Profile 01 · Room 201</p>
            <p className="text-[11px] text-[#2457A7]">Documents Verified</p>
          </div>
        </div>
      </SceneFallback>
    );
  }

  return (
    <div
      ref={ref}
      className="relative h-[340px] w-full overflow-hidden rounded-2xl border border-[#E5E7EB] bg-gradient-to-b from-[#FFFFFF] to-[#FAF8F5] shadow-xs sm:h-[380px]"
    >
      {isActive ? (
        <Canvas camera={{ position: [0, 0, 5.2], fov: 38 }} dpr={[1, 1.5]}>
          <StudioLighting />
          <ResidentCardsScene hovered={hovered} setHovered={setHovered} />
        </Canvas>
      ) : null}
      <div className="pointer-events-none absolute right-3 bottom-3 left-3 flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-white/95 px-3.5 py-2 backdrop-blur-xs">
        <div>
          <p className="text-xs font-bold text-[#10264A]">Resident Profile 01 · Room 201</p>
          <p className="text-[11px] text-[#64748B]">Documents: 2 / 2 Verified · Agreement Signed</p>
        </div>
        <span className="rounded-md bg-[#EAF1FC] px-2 py-0.5 text-[10px] font-semibold text-[#2457A7]">
          {hovered ? `Inspecting ${hovered}` : "Verified"}
        </span>
      </div>
    </div>
  );
}
