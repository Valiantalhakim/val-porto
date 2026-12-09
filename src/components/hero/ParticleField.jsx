"use client";

import { motion } from "framer-motion";

export default function ParticleField({ particles }) {
  return particles.map((particle) => (
    <motion.span
      key={`${particle.left}-${particle.top}`}
      aria-hidden="true"
      className="absolute h-2 w-2 rounded-full bg-cyan-200 shadow-[0_0_18px_rgba(103,232,249,0.8)]"
      style={{ left: particle.left, top: particle.top }}
      animate={{ opacity: [0.15, 0.95, 0.15], scale: [0.8, 1.25, 0.8] }}
      transition={{ duration: 4.5, delay: particle.delay, repeat: Infinity, ease: "easeInOut" }}
    />
  ));
}
