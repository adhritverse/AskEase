"use client";

import { useEffect, useRef, useState } from "react";
import { Environment } from "@react-three/drei";

export const PALETTE = {
  navy: "#10264A",
  deepBlue: "#183B70",
  blue: "#2457A7",
  skyBlue: "#4785D1",
  lightBlue: "#EAF1FC",
  ivory: "#FFFDF8",
  cream: "#F7F3EA",
  white: "#FFFFFF",
  slate: "#64748B",
  border: "#CBD5E1",
  emerald: "#10B981",
  amber: "#F59E0B",
} as const;

/**
 * Detects whether the user prefers reduced motion.
 */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() =>
    typeof window !== "undefined" && window.matchMedia
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

/**
 * Checks if WebGL is available in the current browser environment.
 */
export function useWebGLSupport(): boolean {
  const [supported] = useState(() => {
    if (typeof window === "undefined") return true;
    try {
      const canvas = document.createElement("canvas");
      return Boolean(
        canvas.getContext("webgl2") ||
          canvas.getContext("webgl") ||
          canvas.getContext("experimental-webgl")
      );
    } catch {
      return false;
    }
  });

  return supported;
}

/**
 * Tracks whether a container is near/in the viewport so we only mount
 * active WebGL contexts when visible, preventing multiple simultaneous
 * heavy WebGL contexts on the page.
 */
export function useIntersectionActive(rootMargin = "240px 0px") {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setIsActive(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsActive(entry.isIntersecting);
      },
      { rootMargin, threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);

  return { ref, isActive };
}

/**
 * Controlled architectural studio lighting rig:
 * soft ambient fill, warm ivory key light, cool sky-blue rim light.
 */
export function StudioLighting({ intensity = 1 }: { intensity?: number }) {
  return (
    <>
      <ambientLight intensity={0.65 * intensity} color={PALETTE.ivory} />
      <directionalLight
        position={[6, 10, 7]}
        intensity={1.15 * intensity}
        color={PALETTE.white}
      />
      <directionalLight
        position={[-6, 4, -5]}
        intensity={0.45 * intensity}
        color={PALETTE.skyBlue}
      />
      <pointLight
        position={[0, 5, 4]}
        intensity={0.35 * intensity}
        color={PALETTE.lightBlue}
      />
      <Environment preset="city" environmentIntensity={0.25} />
    </>
  );
}
