"use client";

import { Fragment, useEffect } from "react";
import { useTextReveal } from "./useTextReveal";
import styles from "./TextReveal.module.css";

export default function TextReveal({ text, effect = "lines" }) {
  const { ref, active, reducedMotion } = useTextReveal();

  useEffect(() => {
    const element = ref.current;
    if (effect !== "lines" || reducedMotion || !element) return;

    function measureLines() {
      const lineHeight = Number.parseFloat(window.getComputedStyle(element).lineHeight);
      const lines = Math.max(1, Math.round(element.offsetHeight / lineHeight) || 1);
      element.style.setProperty("--line-count", lines);
    }

    measureLines();
    if (!window.ResizeObserver) return;
    const observer = new ResizeObserver(measureLines);
    observer.observe(element);
    return () => observer.disconnect();
  }, [effect, reducedMotion, ref]);

  return (
    <span
      ref={ref}
      className={styles[effect]}
      data-text-motion={reducedMotion ? undefined : active ? "active" : "waiting"}
    >
      {effect === "words" ? (
        <>
          <span className="sr-only">{text}</span>
          <span aria-hidden="true">
            {text.split(/(\s+)/).map((word, index) => (
              word.trim() ? (
                <span key={index} className={styles.word} style={{ "--word-delay": `${Math.floor(index / 2) * 85}ms` }}>
                  {word}
                </span>
              ) : <Fragment key={index}>{word}</Fragment>
            ))}
          </span>
        </>
      ) : text}
    </span>
  );
}
