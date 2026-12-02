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

const STAGES = [
  { id: 0, title: "Request", detail: "Resident submits issue with room tag" },
  { id: 1, title: "Assigned", detail: "Routed to on-duty maintenance staff" },
  { id: 2, title: "In Progress", detail: "Technician updates status in real time" },
  { id: 3, title: "Completed", detail: "Verified & closed in activity log" },
];

function WorkflowScene({
  activeStage,
  onSelectStage,
}: {
  activeStage: number;
  onSelectStage: (id: number) => void;
}) {
  const pulseRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!pulseRef.current) return;
    const t = (state.clock.elapsedTime * 0.45) % 1;
    pulseRef.current.position.x = THREE.MathUtils.lerp(-1.8, 1.8, t);
  });

  return (
    <group>
      {/* Connecting Track */}
      <mesh position={[0, 0, -0.05]}>
        <boxGeometry args={[3.8, 0.08, 0.08]} />
        <meshStandardMaterial color={PALETTE.lightBlue} roughness={0.4} />
      </mesh>

      {/* Travelling Illuminated Blue Pulse */}
      <mesh ref={pulseRef} position={[-1.8, 0, 0.05]}>
        <sphereGeometry args={[0.11, 16, 16]} />
        <meshStandardMaterial
          color={PALETTE.skyBlue}
          emissive={PALETTE.blue}
          emissiveIntensity={0.8}
        />
      </mesh>

      {/* Stage Nodes */}
      {STAGES.map((stage, idx) => {
        const x = -1.8 + idx * 1.2;
        const isActive = activeStage === stage.id;
        return (
          <RoundedBox
            key={stage.id}
            args={[0.72, isActive ? 0.72 : 0.56, 0.28]}
            radius={0.1}
            smoothness={4}
            position={[x, 0, 0]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectStage(stage.id);
            }}
          >
            <meshStandardMaterial
              color={isActive ? PALETTE.blue : idx <= activeStage ? PALETTE.skyBlue : PALETTE.white}
              roughness={0.35}
              metalness={0.08}
            />
          </RoundedBox>
        );
      })}
    </group>
  );
}

export default function MaintenanceWorkflow3D() {
  const { ref, isActive } = useIntersectionActive("260px 0px");
  const reducedMotion = usePrefersReducedMotion();
  const webglSupported = useWebGLSupport();
  const [activeStage, setActiveStage] = useState(2);

  if (!webglSupported || reducedMotion) {
    return (
      <SceneFallback title="Maintenance Workflow" subtitle="4-Stage Lifecycle">
        <div className="grid grid-cols-2 gap-2">
          {STAGES.map((s) => (
            <div key={s.id} className="rounded-xl border border-[#E5E7EB] bg-white p-3">
              <p className="text-xs font-bold text-[#10264A]">{s.title}</p>
              <p className="mt-0.5 text-[10px] text-[#64748B]">{s.detail}</p>
            </div>
          ))}
        </div>
      </SceneFallback>
    );
  }

  return (
    <div
      ref={ref}
      className="relative h-[320px] w-full overflow-hidden rounded-2xl border border-[#E5E7EB] bg-gradient-to-b from-[#FFFFFF] to-[#FAF8F5] shadow-xs sm:h-[360px]"
    >
      {isActive ? (
        <Canvas camera={{ position: [0, 0.4, 4.6], fov: 36 }} dpr={[1, 1.5]}>
          <StudioLighting />
          <WorkflowScene activeStage={activeStage} onSelectStage={setActiveStage} />
        </Canvas>
      ) : null}

      <div className="absolute top-3 left-3 flex flex-wrap gap-1 rounded-lg border border-[#E5E7EB] bg-white/90 p-1 backdrop-blur-xs">
        {STAGES.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setActiveStage(s.id)}
            className={`rounded-md px-2 py-1 text-[10px] font-semibold transition-colors ${
              activeStage === s.id
                ? "bg-[#2457A7] text-white"
                : "text-[#10264A] hover:bg-[#EAF1FC]"
            }`}
          >
            {s.title}
          </button>
        ))}
      </div>

      <div className="absolute right-3 bottom-3 left-3 rounded-xl border border-[#E5E7EB] bg-white/95 px-3.5 py-2.5 backdrop-blur-xs">
        <p className="text-xs font-bold text-[#10264A]">
          Stage {activeStage + 1}: {STAGES[activeStage].title}
        </p>
        <p className="text-[11px] text-[#64748B]">{STAGES[activeStage].detail}</p>
      </div>
    </div>
  );
}
