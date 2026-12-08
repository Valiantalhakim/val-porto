"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const updatedReveals = new Set();
    let frameId = null;

    function updateReveals() {
      frameId = null;
      const viewportHeight = document.documentElement.clientHeight;
      const isCompact = viewportHeight < 640 || document.documentElement.clientWidth < 640;
      const reveals = Array.from(document.querySelectorAll("[data-scroll-reveal]"), (element) => {
        const { top, bottom, height } = element.getBoundingClientRect();
        const order = Number(element.dataset.scrollReveal) || 0;
        const depth = Math.min(height * 0.85, viewportHeight * (isCompact ? 0.28 : 0.32));
        const stagger = Math.min(depth * 0.15, isCompact ? 18 : 32) * order;
        const edgeDistance = Math.min(bottom, viewportHeight - top);
        const progress = Math.max(0, Math.min(1, (edgeDistance - stagger) / (depth || 1)));
        const opacity = progress * progress * (3 - 2 * progress);
        return { element, opacity: opacity.toFixed(3) };
      });

      for (const { element, opacity } of reveals) {
        updatedReveals.add(element);
        element.style.setProperty("--scroll-reveal-opacity", opacity);
      }

      for (const element of updatedReveals) {
        if (!element.isConnected) updatedReveals.delete(element);
      }
    }

    function scheduleUpdate() {
      if (frameId === null) frameId = window.requestAnimationFrame(updateReveals);
    }

    const resizeObserver = new ResizeObserver(scheduleUpdate);
    resizeObserver.observe(document.body);
    const mutationObserver = new MutationObserver(scheduleUpdate);
    const main = document.querySelector("main");
    if (main) mutationObserver.observe(main, { childList: true, subtree: true });
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    updateReveals();

    return () => {
      resizeObserver.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      updatedReveals.forEach((element) => element.style.removeProperty("--scroll-reveal-opacity"));
    };
  }, [pathname]);

  return (
    <style>{`
      @media (prefers-reduced-motion: no-preference) {
        [data-scroll-reveal]:not(:focus-within, :has(.fixed.inset-0)) {
          opacity: var(--scroll-reveal-opacity, 1);
        }
      }
    `}</style>
  );
}
