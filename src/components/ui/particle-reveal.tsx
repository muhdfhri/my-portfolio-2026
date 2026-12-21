import { useEffect, useRef, useState, type ReactNode } from "react";

interface Particle {
  hx: number;
  hy: number;
  sx: number;
  sy: number;
  swirlX: number;
  swirlY: number;
  size: number;
  delay: number;
  duration: number;
  color: string;
}

interface ParticleRevealProps {
  children: ReactNode;
  className?: string;
}

/**
 * Triggers a one-shot dust/particle assemble reveal on mount (no scroll needed).
 * Particles swirl inward onto text blocks as the DOM text materializes underneath,
 * then the canvas unmounts cleanly so idle CPU cost is zero.
 */
export default function ParticleReveal({ children, className = "" }: ParticleRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setRevealed(true);
      setDone(true);
      return;
    }

    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) {
      setRevealed(true);
      setDone(true);
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      setRevealed(true);
      setDone(true);
      return;
    }

    const rect = container.getBoundingClientRect();
    const width = Math.max(1, Math.round(rect.width));
    const height = Math.max(1, Math.min(Math.round(rect.height), window.innerHeight * 1.4));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.scale(dpr, dpr);

    // Sample visible text blocks inside container to seed particles over actual text areas
    const targets = container.querySelectorAll<HTMLElement>("h1, h2, h3, h4, p, li");
    const particles: Particle[] = [];
    const isDark = document.documentElement.classList.contains("dark");
    const palette = isDark
      ? [
          "rgba(226, 232, 240, 0.55)",
          "rgba(148, 163, 184, 0.45)",
          "rgba(100, 116, 139, 0.4)",
          "rgba(243, 104, 15, 0.45)",
        ]
      : [
          "rgba(50, 64, 79, 0.55)",
          "rgba(100, 116, 139, 0.45)",
          "rgba(148, 163, 184, 0.42)",
          "rgba(243, 104, 15, 0.35)",
        ];

    targets.forEach((el, idx) => {
      const r = el.getBoundingClientRect();
      const top = r.top - rect.top;
      const left = r.left - rect.left;
      if (top > height || r.width < 10 || r.height < 8) return;

      // Proportional particle count per text block, capped for 60fps smoothness
      const count = Math.min(48, Math.max(10, Math.round((r.width * r.height) / 520)));
      const blockDelay = Math.min(0.28, idx * 0.022);

      for (let i = 0; i < count; i++) {
        const hx = left + Math.random() * r.width;
        const hy = top + Math.random() * r.height;
        const angle = Math.random() * Math.PI * 2;
        const dist = 20 + Math.random() * 68;
        const sx = hx + Math.cos(angle) * dist;
        const sy = hy + Math.sin(angle) * dist + 14;
        const swirl = (Math.random() - 0.5) * 34;

        particles.push({
          hx,
          hy,
          sx,
          sy,
          swirlX: -Math.sin(angle) * swirl,
          swirlY: Math.cos(angle) * swirl,
          size: 1.1 + Math.random() * 1.1,
          delay: blockDelay + Math.random() * 0.16,
          duration: 0.52 + Math.random() * 0.28,
          color: palette[Math.random() < 0.09 ? 3 : Math.floor(Math.random() * 3)],
        });
      }
    });

    // Trigger CSS text materialization slightly after particles start converging
    const revealTimer = window.setTimeout(() => setRevealed(true), 70);

    const start = performance.now();
    let raf = 0;

    const frame = (now: number) => {
      const elapsed = (now - start) / 1000;
      ctx.clearRect(0, 0, width, height);

      let anyActive = false;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const rawT = (elapsed - p.delay) / p.duration;
        if (rawT >= 1) continue;
        anyActive = true;

        const t = Math.max(0, rawT);
        // Cubic ease-out
        const e = 1 - Math.pow(1 - t, 3);
        const arc = Math.sin(e * Math.PI);

        const x = p.sx + (p.hx - p.sx) * e + p.swirlX * arc;
        const y = p.sy + (p.hy - p.sy) * e + p.swirlY * arc;

        // Fade in quickly, dissolve smoothly as particles lock into the text
        const alpha = t < 0.15 ? t / 0.15 : 1 - Math.pow((t - 0.15) / 0.85, 1.4);
        if (alpha <= 0.01) continue;

        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;

      if (anyActive && elapsed < 1.35) {
        raf = requestAnimationFrame(frame);
      } else {
        setDone(true);
      }
    };

    raf = requestAnimationFrame(frame);

    return () => {
      window.clearTimeout(revealTimer);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <div
        className="transition-[opacity,filter,transform] duration-600 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none"
        style={{
          opacity: revealed ? 1 : 0,
          filter: revealed ? "blur(0px)" : "blur(4px)",
          transform: revealed ? "translateY(0px)" : "translateY(6px)",
        }}
      >
        {children}
      </div>

      {!done && (
        <canvas
          ref={canvasRef}
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 z-10 w-full"
        />
      )}
    </div>
  );
}

