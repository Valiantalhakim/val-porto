"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useTextReveal } from "./useTextReveal";

function AnimatedText({ text }) {
  const [visibleText, setVisibleText] = useState("");

  useEffect(() => {
    const characters = Array.from(text);
    const delay = Math.min(34, 3200 / characters.length);
    let index = 0;
    const interval = window.setInterval(() => {
      index += 1;
      setVisibleText(characters.slice(0, index).join(""));
      if (index === characters.length) window.clearInterval(interval);
    }, delay);

    return () => window.clearInterval(interval);
  }, [text]);

  return (
    <motion.span
      aria-hidden="true"
      className="col-start-1 row-start-1"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {visibleText}
      {visibleText !== text && (
        <motion.span
          className="relative inline-block h-[0.9em] w-0 align-[-0.1em] after:absolute after:inset-y-0 after:left-px after:w-px after:bg-current after:content-['']"
          animate={{ opacity: [1, 0.25, 1] }}
          transition={{ duration: 0.9, repeat: Infinity }}
        />
      )}
    </motion.span>
  );
}

export default function TypingHighlight({ text }) {
  const { ref, active, reducedMotion } = useTextReveal();

  return (
    <span ref={ref} className="inline-grid w-full grid-cols-[minmax(0,1fr)] align-top">
      <span className={reducedMotion ? "col-start-1 row-start-1" : "col-start-1 row-start-1 opacity-0"}>
        {text}
      </span>
      {!reducedMotion && active && text && <AnimatedText key={text} text={text} />}
    </span>
  );
}
