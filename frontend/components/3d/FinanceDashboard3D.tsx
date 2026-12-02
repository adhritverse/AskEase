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

const DATASETS = {
  revenue: {
    label: "Collections",
    summary: "96.8% Collected",
    bars: [
      { label: "Jan", value: 0.72, text: "91%" },
      { label: "Feb", value: 0.8, text: "93%" },
      { label: "Mar", value: 0.76, text: "92%" },
      { label: "Apr", value: 0.92, text: "97%" },
    ],
  },
  expenses: {
    label: "Utilities",
    summary: "On-Budget",
    bars: [
      { label: "Jan", value: 0.55, text: "55%" },
      { label: "Feb", value: 0.48, text: "48%" },
      { label: "Mar", value: 0.62, text: "62%" },
      { label: "Apr", value: 0.51, text: "51%" },
    ],
  },
} as const;

export default function FinanceDashboard3D() {
  const { ref, isActive } = useIntersectionActive("260px 0px");
  const reducedMotion = usePrefersReducedMotion();
  const webglSupported = useWebGLSupport();
  const [tab, setTab] = useState<"revenue" | "expenses">("revenue");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const activeData = DATASETS[tab];

  if (!webglSupported || reducedMotion) {
    return (
      <SceneFallback title="Financial Ledger" subtitle={activeData.summary}>
        <div className="grid grid-cols-4 gap-2">
          {activeData.bars.map((b) => (
            <div key={b.label} className="rounded-xl border border-[#E5E7EB] bg-white p-3 text-center">
              <p className="text-xs font-bold text-[#10264A]">{b.text}</p>
              <p className="text-[10px] text-[#64748B]">{b.label}</p>
            </div>
          ))}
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
        <Canvas camera={{ position: [0, 0.7, 4.8], fov: 38 }} dpr={[1, 1.5]}>
          <StudioLighting />
          <group position={[0, -0.35, 0]}>
            <RoundedBox args={[3.8, 0.14, 1.8]} radius={0.06} smoothness={3}>
              <meshStandardMaterial color={PALETTE.cream} roughness={0.45} />
            </RoundedBox>
            {activeData.bars.map((bar, idx) => {
              const h = bar.value * 1.65;
              const isHovered = hoveredIdx === idx;
              return (
                <group key={bar.label} position={[-1.05 + idx * 0.7, h / 2 + 0.08, 0]}>
                  <RoundedBox
                    args={[0.42, h, 0.42]}
                    radius={0.05}
                    smoothness={3}
                    onPointerOver={() => setHoveredIdx(idx)}
                    onPointerOut={() => setHoveredIdx(null)}
                  >
                    <meshStandardMaterial
                      color={isHovered ? PALETTE.navy : PALETTE.blue}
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

      <div className="absolute top-3 left-3 flex items-center gap-1 rounded-lg border border-[#E5E7EB] bg-white/90 p-1 backdrop-blur-xs">
        {(["revenue", "expenses"] as const).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
              tab === key ? "bg-[#2457A7] text-white" : "text-[#10264A] hover:bg-[#EAF1FC]"
            }`}
          >
            {DATASETS[key].label}
          </button>
        ))}
      </div>

      <div className="pointer-events-none absolute right-3 bottom-3 rounded-xl border border-[#E5E7EB] bg-white/95 px-3 py-2 text-right backdrop-blur-xs">
        <p className="text-[10px] font-medium text-[#64748B]">
          {hoveredIdx !== null ? activeData.bars[hoveredIdx].label : "Status"}
        </p>
        <p className="text-xs font-bold text-[#10264A]">
          {hoveredIdx !== null ? activeData.bars[hoveredIdx].text : activeData.summary}
        </p>
      </div>
    </div>
  );
}
