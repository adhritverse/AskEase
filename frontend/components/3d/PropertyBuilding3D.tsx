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

interface RoomInfo {
  id: string;
  floor: number;
  label: string;
  status: string;
  pos: [number, number, number];
}

const ROOMS: RoomInfo[] = [
  { id: "101", floor: 1, label: "Room 101 · Reception Wing", status: "Occupied", pos: [-0.9, -0.75, 0.3] },
  { id: "102", floor: 1, label: "Room 102 · Ground Suite", status: "Available", pos: [0.9, -0.75, 0.3] },
  { id: "201", floor: 2, label: "Room 201 · East Corridor", status: "Occupied", pos: [-0.9, 0.05, 0.3] },
  { id: "202", floor: 2, label: "Room 202 · West Corridor", status: "Occupied", pos: [0.9, 0.05, 0.3] },
  { id: "301", floor: 3, label: "Room 301 · Upper Deck", status: "Maintenance", pos: [-0.9, 0.85, 0.3] },
  { id: "302", floor: 3, label: "Room 302 · Upper Deck", status: "Available", pos: [0.9, 0.85, 0.3] },
];

function BuildingModel({
  selectedFloor,
  selectedRoom,
  onSelectRoom,
}: {
  selectedFloor: number | null;
  selectedRoom: RoomInfo | null;
  onSelectRoom: (room: RoomInfo) => void;
}) {
  const floors = [
    { level: 1, y: -0.95 },
    { level: 2, y: -0.15 },
    { level: 3, y: 0.65 },
  ];

  return (
    <group position={[0, -0.1, 0]}>
      {/* Base Foundation */}
      <RoundedBox
        args={[3.6, 0.18, 2.5]}
        radius={0.05}
        smoothness={3}
        position={[0, -1.18, 0]}
      >
        <meshStandardMaterial color={PALETTE.navy} roughness={0.5} />
      </RoundedBox>

      {/* Floor Slabs */}
      {floors.map((f) => {
        const isHighlighted = selectedFloor === f.level;
        return (
          <group key={f.level}>
            <RoundedBox
              args={[3.2, 0.12, 2.1]}
              radius={0.04}
              smoothness={3}
              position={[0, f.y, 0]}
            >
              <meshStandardMaterial
                color={isHighlighted ? PALETTE.skyBlue : PALETTE.cream}
                roughness={0.45}
              />
            </RoundedBox>
            {/* Back Architectural Wall Cutaway */}
            <RoundedBox
              args={[3.2, 0.68, 0.1]}
              radius={0.03}
              smoothness={3}
              position={[0, f.y + 0.4, -0.98]}
            >
              <meshStandardMaterial
                color={isHighlighted ? PALETTE.lightBlue : PALETTE.ivory}
                roughness={0.5}
              />
            </RoundedBox>
          </group>
        );
      })}

      {/* Roof Cap */}
      <RoundedBox
        args={[3.35, 0.14, 2.2]}
        radius={0.05}
        smoothness={3}
        position={[0, 1.45, 0]}
      >
        <meshStandardMaterial color={PALETTE.deepBlue} roughness={0.4} />
      </RoundedBox>

      {/* Interactive Room Blocks */}
      {ROOMS.map((room) => {
        const isSelected = selectedRoom?.id === room.id;
        const isFloorActive = selectedFloor === room.floor;
        const color = isSelected
          ? PALETTE.blue
          : isFloorActive
            ? PALETTE.skyBlue
            : PALETTE.white;

        return (
          <RoundedBox
            key={room.id}
            args={[1.15, 0.46, 0.95]}
            radius={0.06}
            smoothness={3}
            position={room.pos}
            onClick={(e) => {
              e.stopPropagation();
              onSelectRoom(room);
            }}
          >
            <meshStandardMaterial
              color={color}
              roughness={0.35}
              metalness={0.06}
            />
          </RoundedBox>
        );
      })}
    </group>
  );
}

export default function PropertyBuilding3D() {
  const { ref, isActive } = useIntersectionActive("260px 0px");
  const reducedMotion = usePrefersReducedMotion();
  const webglSupported = useWebGLSupport();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  const [selectedFloor, setSelectedFloor] = useState<number | null>(null);
  const [selectedRoom, setSelectedRoom] = useState<RoomInfo | null>(ROOMS[2]);

  const handleReset = () => {
    controlsRef.current?.reset();
    setSelectedFloor(null);
  };

  if (!webglSupported || reducedMotion) {
    return (
      <SceneFallback
        title="Multi-Property Building Overview"
        subtitle="3-Floor Architectural Structure"
      >
        <div className="grid grid-cols-2 gap-2.5">
          {ROOMS.map((room) => (
            <div
              key={room.id}
              className="rounded-xl border border-[#E5E7EB] bg-white p-3"
            >
              <p className="text-xs font-bold text-[#10264A]">{room.label}</p>
              <p className="mt-1 text-[11px] font-medium text-[#2457A7]">
                {room.status}
              </p>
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
        <Canvas camera={{ position: [4.2, 2.6, 4.8], fov: 36 }} dpr={[1, 1.5]}>
          <StudioLighting intensity={1.1} />
          <BuildingModel
            selectedFloor={selectedFloor}
            selectedRoom={selectedRoom}
            onSelectRoom={(room) => {
              setSelectedRoom(room);
              setSelectedFloor(room.floor);
            }}
          />
          <ContactShadows
            position={[0, -1.35, 0]}
            opacity={0.3}
            scale={8}
            blur={2.2}
            far={3.5}
            color="#10264A"
          />
          <OrbitControls
            ref={controlsRef}
            enableZoom={false}
            enablePan={false}
            minPolarAngle={Math.PI / 4}
            maxPolarAngle={Math.PI / 2.1}
          />
        </Canvas>
      ) : null}

      {/* Floor Filter Controls */}
      <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white/90 p-1 backdrop-blur-xs">
        {[1, 2, 3].map((floor) => (
          <button
            key={floor}
            type="button"
            onClick={() =>
              setSelectedFloor((prev) => (prev === floor ? null : floor))
            }
            className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
              selectedFloor === floor
                ? "bg-[#2457A7] text-white"
                : "text-[#10264A] hover:bg-[#EAF1FC]"
            }`}
          >
            F{floor}
          </button>
        ))}
        <button
          type="button"
          onClick={handleReset}
          aria-label="Reset camera"
          className="rounded-md p-1 text-[#64748B] hover:bg-[#EAF1FC] hover:text-[#10264A]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Selected Room Info */}
      {selectedRoom && (
        <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-white/95 px-3.5 py-2.5 backdrop-blur-xs sm:left-auto sm:w-64">
          <div>
            <p className="text-xs font-bold text-[#10264A]">
              {selectedRoom.label}
            </p>
            <p className="text-[11px] text-[#64748B]">
              Floor {selectedRoom.floor} · {selectedRoom.status}
            </p>
          </div>
          <span className="rounded-md bg-[#EAF1FC] px-2 py-0.5 text-[10px] font-semibold text-[#2457A7]">
            Active
          </span>
        </div>
      )}
    </div>
  );
}
