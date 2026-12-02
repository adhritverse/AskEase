"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

interface ParallaxBackgroundProps {
  src: string;
  alt: string;
}

export function ParallaxBackground({ src, alt }: ParallaxBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <motion.div style={{ y }} className="relative -inset-y-12 h-[125%] w-full">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover object-center"
        />
      </motion.div>
    </div>
  );
}
