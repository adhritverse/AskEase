"use client";

import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import {
  PALETTE,
  StudioLighting,
  useIntersectionActive,
  usePrefersReducedMotion,
  useWebGLSupport,
} from "./ScenePrimitives";
import { SceneFallback } from "./SceneFallback";

const METRICS = [
  { label: "Q1", value: 0.65, display: "84%" },
  { label: "Q2", value: 0.78, display: "89%" },
  { label: "Q3", value: 0.88, display: "93%" },
  { label: "Q4", value: 0.96, display: "96%" },
];

export default function AnalyticsScene3D() {
  const { ref, isActive } = useIntersectionActive("260px 0px");
  const reducedMotion = usePrefersReducedMotion();
  const webglSupported = useWebGLSupport();
  const [hovered, setHovered] = useState<number | null>(null);

  if (!webglSupported || reducedMotion) {
    return (
      <SceneFallback title="Operational Analytics" subtitle="Illustrative Demo Data">
        <div className="grid grid-cols-4 gap-2">
          {METRICS.map((m) => (
            <div key={m.label} className="rounded-xl border border-[#E5E7EB] bg-white p-3 text-center">
              <p className="text-sm font-bold text-[#10264A]">{m.display}</p>
              <p className="text-[10px] text-[#64748B]">{m.label}</p>
            </div>
          ))}
        </div>
      </SceneFallback>
    );
  }

  return (
    <div
      ref={ref}
      className="relative h-[320px] w-full overflow-hidden rounded-2xl border border-[#E5E7EB] bg-gradient-to-b from-[#FFFFFF] to-[#EFF6FF] shadow-xs sm:h-[360px]"
    >
      {isActive ? (
        <Canvas camera={{ position: [0.4, 0.8, 4.6], fov: 36 }} dpr={[1, 1.5]}>
          <StudioLighting />
          <group position={[0, -0.4, 0]}>
            <RoundedBox args={[3.6, 0.12, 1.6]} radius={0.05} smoothness={3}>
              <meshStandardMaterial color={PALETTE.ivory} roughness={0.45} />
            </RoundedBox>
            {METRICS.map((m, idx) => {
              const h = m.value * 1.55;
              const isHovered = hovered === idx;
              return (
                <group key={m.label} position={[-1.05 + idx * 0.7, h / 2 + 0.07, 0]}>
                  <RoundedBox
                    args={[0.38, h, 0.38]}
                    radius={0.05}
                    smoothness={3}
                    onPointerOver={() => setHovered(idx)}
                    onPointerOut={() => setHovered(null)}
                  >
                    <meshStandardMaterial
                      color={isHovered ? PALETTE.navy : PALETTE.skyBlue}
                      roughness={0.35}
                      metalness={0.1}
                    />
                  </RoundedBox>
                </group>
              );
            })}
          </group>
        </Canvas>
      ) : null}

      <div className="pointer-events-none absolute right-3 bottom-3 rounded-lg border border-[#E5E7EB] bg-white/90 px-2.5 py-1 text-[10px] font-medium text-[#10264A]">
        {hovered !== null
          ? `${METRICS[hovered].label}: ${METRICS[hovered].display} (Illustrative)`
          : "Illustrative Demo Data · Hover bars"}
      </div>
    </div>
  );
}
