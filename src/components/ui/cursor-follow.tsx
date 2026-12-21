"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Eye } from "lucide-react";

interface CursorFollowProps {
  children: React.ReactNode;
  className?: string;
}

const SPRING_CONFIG = { stiffness: 520, damping: 38, mass: 0.45 };

const CursorFollow: React.FC<CursorFollowProps> = ({
  children,
  className = "",
}) => {
  const [enabled, setEnabled] = useState(false);
  const [cursorText, setCursorText] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  const textRef = useRef<string | null>(null);
  const visibleRef = useRef(false);

  // MotionValues update transforms directly without triggering React re-renders.
  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const springX = useSpring(rawX, SPRING_CONFIG);
  const springY = useSpring(rawY, SPRING_CONFIG);
  // Snap to integer pixels so text inside the cursor badge stays razor-sharp.
  const x = useTransform(springX, Math.round);
  const y = useTransform(springY, Math.round);

  useEffect(() => {
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      const ok = pointerQuery.matches && !motionQuery.matches && window.innerWidth >= 1024;
      setEnabled(ok);
      if (!ok) {
        visibleRef.current = false;
        setVisible(false);
        textRef.current = null;
        setCursorText(null);
      }
    };

    update();
    window.addEventListener("resize", update, { passive: true });
    pointerQuery.addEventListener("change", update);
    motionQuery.addEventListener("change", update);
    return () => {
      window.removeEventListener("resize", update);
      pointerQuery.removeEventListener("change", update);
      motionQuery.removeEventListener("change", update);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enabled) return;
    rawX.set(e.clientX);
    rawY.set(e.clientY);
    if (!visibleRef.current) {
      visibleRef.current = true;
      setVisible(true);
    }
  };

  const handlePointerOver = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enabled) return;
    const target = e.target as HTMLElement | null;
    const next =
      target?.getAttribute("data-cursor-text") ??
      target?.closest("[data-cursor-text]")?.getAttribute("data-cursor-text") ??
      null;
    if (next !== textRef.current) {
      textRef.current = next;
      setCursorText(next);
    }
  };

  const handlePointerLeave = () => {
    if (!enabled) return;
    if (visibleRef.current) {
      visibleRef.current = false;
      setVisible(false);
    }
    if (textRef.current !== null) {
      textRef.current = null;
      setCursorText(null);
    }
  };

  return (
    <div
      className={`relative h-full w-full ${className}`}
      onPointerMove={handlePointerMove}
      onPointerOver={handlePointerOver}
      onPointerLeave={handlePointerLeave}
      style={{ cursor: enabled ? "none" : "auto" }}
    >
      {children}

      {enabled && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed left-0 top-0 z-50"
          style={{ x, y }}
        >
          <div
            className={`-translate-x-1/2 -translate-y-1/2 transition-opacity duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] ${
              visible ? "opacity-100" : "opacity-0"
            }`}
          >
            {cursorText ? (
              <div className="flex h-7 items-center gap-1.5 whitespace-nowrap rounded-full bg-accent px-3 text-xs font-medium tracking-wide text-white antialiased shadow-md">
                <Eye className="h-3.5 w-3.5 shrink-0" />
                <span>{cursorText}</span>
              </div>
            ) : (
              <div className="h-3.5 w-3.5 rounded-full bg-accent shadow-sm" />
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default CursorFollow;
