"use client";

import { useReducedMotion } from "framer-motion";
import { useRef, useState, useSyncExternalStore } from "react";

const mobileQuery = "(max-width: 767px)";
const contentsIndex = -1;
const pageKeys = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 };

function subscribeToViewport(callback) {
  const query = window.matchMedia(mobileQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function isMobileViewport() {
  return window.matchMedia(mobileQuery).matches;
}

function spreadOf(index) {
  return Math.floor((index + 1) / 2);
}

export function useAlbumNavigation(pageCount) {
  const [index, setIndex] = useState(contentsIndex);
  const [turn, setTurn] = useState(null);
  const swipeStart = useRef(null);
  const reducedMotion = useReducedMotion();
  const mobile = useSyncExternalStore(subscribeToViewport, isMobileViewport, () => false);
  const spread = spreadOf(index);
  const lastSpread = spreadOf(pageCount - 1);
  const displayIndex = turn?.forward ? turn.to : index;
  const frontIndex = turn?.forward ? index : turn?.to ?? index;

  function openPage(next) {
    if (turn || next === index || next < (mobile ? contentsIndex : 0) || next >= pageCount) return;

    if (reducedMotion || (!mobile && spreadOf(next) === spread)) {
      setIndex(next);
      return;
    }

    setTurn({ to: next, forward: next > index, vertical: mobile });
  }

  function finishTurn() {
    if (!turn) return;
    setIndex(turn.to);
    setTurn(null);
  }

  function stepPage(step) {
    if (turn) return;

    if (mobile) {
      openPage(index + step);
      return;
    }

    const nextSpread = spread + step;
    if (nextSpread >= 0 && nextSpread <= lastSpread) openPage(Math.max(0, nextSpread * 2 - 1));
  }

  function startSwipe(event) {
    if (event.pointerType !== "touch" || !event.isPrimary || !mobile) return;
    swipeStart.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
  }

  function cancelSwipe() {
    swipeStart.current = null;
  }

  function finishSwipe(event) {
    const start = swipeStart.current;
    if (!start || start.id !== event.pointerId) return;
    cancelSwipe();

    const distanceX = event.clientX - start.x;
    const distanceY = event.clientY - start.y;
    if (Math.abs(distanceY) < 44 || Math.abs(distanceY) < Math.abs(distanceX) * 1.25) return;
    stepPage(distanceY < 0 ? 1 : -1);
  }

  function handleKeyDown(event) {
    const step = pageKeys[event.key];
    if (!step) return;
    event.preventDefault();
    stepPage(step);
  }

  const rotation = turn?.vertical ? "rotateX" : "rotateY";
  const foldedAngle = turn?.vertical ? 180 : -180;

  return {
    index,
    leftIndex: spreadOf(turn && !turn.forward ? turn.to : index) * 2 - 1,
    rightIndex: mobile ? displayIndex : spreadOf(displayIndex) * 2,
    hasPreviousSpread: spread > 0,
    hasNextSpread: spread < lastSpread,
    counter: mobile ? (index === contentsIndex ? "Contents" : `${index + 1} / ${pageCount}`) : `${spread + 1} / ${lastSpread + 1}`,
    sheet: turn && {
      vertical: turn.vertical,
      frontIndex: turn.vertical ? frontIndex : spreadOf(frontIndex) * 2,
      backIndex: turn.vertical ? -1 : spreadOf(turn.forward ? turn.to : index) * 2 - 1,
      initial: { [rotation]: turn.forward ? 0 : foldedAngle },
      animate: { [rotation]: turn.forward ? foldedAngle : 0 },
    },
    openPage,
    stepPage,
    finishTurn,
    bookEvents: {
      onPointerDown: startSwipe,
      onPointerUp: finishSwipe,
      onPointerCancel: cancelSwipe,
      onKeyDown: handleKeyDown,
    },
  };
}
