"use client";

import { useInView } from "framer-motion";
import { usePathname } from "next/navigation";
import { useRef, useSyncExternalStore } from "react";

const motionPreference = "(prefers-reduced-motion: reduce)";

function subscribe(callback) {
  const query = window.matchMedia(motionPreference);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function prefersReducedMotion() {
  return window.matchMedia(motionPreference).matches;
}

export function useTextReveal() {
  const replay = usePathname() === "/";
  const ref = useRef(null);
  const active = useInView(ref, { once: !replay, amount: replay ? "some" : 0.25 });
  const reducedMotion = useSyncExternalStore(subscribe, prefersReducedMotion, () => true);

  return { ref, active, reducedMotion };
}
