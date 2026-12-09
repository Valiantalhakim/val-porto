"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const main = document.querySelector("main");
    if (!main || !window.IntersectionObserver) return;

    const replayOnReturn = pathname === "/";
    const tracked = new Set();
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) {
          target.dataset.revealState = "visible";
          if (!replayOnReturn) observer.unobserve(target);
        } else if (replayOnReturn) {
          target.dataset.revealState = "pending";
        }
      }
    });

    function trackReveals() {
      for (const element of tracked) {
        if (main.contains(element)) continue;
        observer.unobserve(element);
        delete element.dataset.revealState;
        tracked.delete(element);
      }

      const viewportHeight = document.documentElement.clientHeight;
      for (const element of main.querySelectorAll("[data-scroll-reveal]")) {
        if (tracked.has(element)) continue;
        tracked.add(element);

        const { top, bottom } = element.getBoundingClientRect();
        const initiallyVisible = bottom > 0 && top < viewportHeight;
        if (initiallyVisible && !replayOnReturn) continue;

        if (!initiallyVisible) element.dataset.revealState = "pending";
        observer.observe(element);
      }
    }

    const mutationObserver = new MutationObserver(trackReveals);
    mutationObserver.observe(main, { childList: true, subtree: true });
    trackReveals();

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
      for (const element of tracked) delete element.dataset.revealState;
    };
  }, [pathname]);

  return null;
}
