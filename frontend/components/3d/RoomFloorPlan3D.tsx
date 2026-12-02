"use client";

import { useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, OrbitControls, RoundedBox } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { RotateCcw } from "lucide-react";
import {
  PALETTE,
  StudioLighting,
  useIntersectionActive,
  usePrefersReducedMotion,
  useWebGLSupport,
} from "./ScenePrimitives";
import { SceneFallback } from "./SceneFallback";

type RoomStatus = "Occupied" | "Available" | "Maintenance";

interface FloorRoom {
  id: string;
  name: string;
  status: RoomStatus;
  beds: string;
  pos: [number, number, number];
}

const FLOOR_ROOMS: FloorRoom[] = [
  { id: "R101", name: "Room 101", status: "Occupied", beds: "2 / 2 Beds", pos: [-1.3, 0.25, -0.75] },
  { id: "R102", name: "Room 102", status: "Available", beds: "0 / 2 Beds", pos: [0, 0.25, -0.75] },
  { id: "R103", name: "Room 103", status: "Occupied", beds: "3 / 3 Beds", pos: [1.3, 0.25, -0.75] },
  { id: "R104", name: "Room 104", status: "Maintenance", beds: "Service", pos: [-1.3, 0.25, 0.75] },
  { id: "R105", name: "Room 105", status: "Occupied", beds: "2 / 2 Beds", pos: [0, 0.25, 0.75] },
  { id: "R106", name: "Room 106", status: "Available", beds: "0 / 1 Bed", pos: [1.3, 0.25, 0.75] },
];

const STATUS_COLOR: Record<RoomStatus, string> = {
  Occupied: PALETTE.blue,
  Available: PALETTE.emerald,
  Maintenance: PALETTE.amber,
};

function FloorPlanModel({
  selected,
  onSelect,
}: {
  selected: FloorRoom;
  onSelect: (room: FloorRoom) => void;
}) {
  return (
    <group>
      {/* Floor Base Plate */}
      <RoundedBox args={[4.4, 0.14, 2.8]} radius={0.06} smoothness={3} position={[0, -0.05, 0]}>
        <meshStandardMaterial color={PALETTE.cream} roughness={0.5} />
      </RoundedBox>

      {/* Central Corridor */}
      <RoundedBox args={[4.1, 0.04, 0.45]} radius={0.02} smoothness={2} position={[0, 0.04, 0]}>
        <meshStandardMaterial color={PALETTE.lightBlue} roughness={0.45} />
      </RoundedBox>

      {/* Room Blocks */}
      {FLOOR_ROOMS.map((room) => {
        const isSelected = selected.id === room.id;
        return (
          <RoundedBox
            key={room.id}
            args={[1.05, isSelected ? 0.52 : 0.38, 0.88]}
            radius={0.06}
            smoothness={3}
            position={[room.pos[0], isSelected ? 0.32 : room.pos[1], room.pos[2]]}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(room);
            }}
          >
            <meshStandardMaterial
              color={STATUS_COLOR[room.status]}
              roughness={0.35}
              metalness={0.08}
            />
          </RoundedBox>
        );
      })}
    </group>
  );
}

export default function RoomFloorPlan3D() {
  const { ref, isActive } = useIntersectionActive("260px 0px");
  const reducedMotion = usePrefersReducedMotion();
  const webglSupported = useWebGLSupport();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [selected, setSelected] = useState<FloorRoom>(FLOOR_ROOMS[1]);

  if (!webglSupported || reducedMotion) {
    return (
      <SceneFallback title="Interactive Room Floor Plan" subtitle="Status by room">
        <div className="grid grid-cols-3 gap-2">
          {FLOOR_ROOMS.map((r) => (
            <div key={r.id} className="rounded-xl border border-[#E5E7EB] bg-white p-2.5">
              <p className="text-xs font-bold text-[#10264A]">{r.name}</p>
              <p className="text-[10px] text-[#64748B]">{r.status}</p>
            </div>
          ))}
        </div>
      </SceneFallback>
    );
  }

  return (
    <div
      ref={ref}
      className="relative h-[360px] w-full overflow-hidden rounded-2xl border border-[#E5E7EB] bg-gradient-to-b from-[#FFFFFF] to-[#EFF6FF] shadow-xs sm:h-[400px]"
    >
      {isActive ? (
        <Canvas camera={{ position: [3.6, 3.2, 4.0], fov: 36 }} dpr={[1, 1.5]}>
          <StudioLighting intensity={1.1} />
          <FloorPlanModel selected={selected} onSelect={setSelected} />
          <ContactShadows
            position={[0, -0.15, 0]}
            opacity={0.26}
            scale={8}
            blur={2.2}
            far={3}
            color="#10264A"
          />
          <OrbitControls
            ref={controlsRef}
            enableZoom={false}
            enablePan={false}
            minPolarAngle={Math.PI / 5}
            maxPolarAngle={Math.PI / 2.2}
          />
        </Canvas>
      ) : null}

      {/* Legend + Reset */}
      <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white/90 px-2.5 py-1.5 text-[10px] font-semibold text-[#10264A] backdrop-blur-xs">
        <span className="inline-flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-[#2457A7]" /> Occupied
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-[#10B981]" /> Available
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-[#F59E0B]" /> Maintenance
        </span>
        <button
          type="button"
          onClick={() => controlsRef.current?.reset()}
          aria-label="Reset floor plan view"
          className="ml-1 rounded p-0.5 text-[#64748B] hover:bg-[#EAF1FC] hover:text-[#10264A]"
        >
          <RotateCcw className="h-3 w-3" />
        </button>
      </div>

      {/* Selected Room Info */}
      <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-white/95 px-3.5 py-2.5 backdrop-blur-xs sm:left-auto sm:w-64">
        <div>
          <p className="text-xs font-bold text-[#10264A]">{selected.name}</p>
          <p className="text-[11px] text-[#64748B]">
            {selected.status} · {selected.beds}
          </p>
        </div>
        <span className="rounded-md bg-[#EAF1FC] px-2 py-0.5 text-[10px] font-semibold text-[#2457A7]">
          Click Room
        </span>
      </div>
    </div>
  );
}
