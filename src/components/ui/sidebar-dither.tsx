import { useEffect, useRef } from "react";

// Classic 4x4 Bayer ordered-dither threshold matrix (0..15 normalized to 0..1)
const BAYER_4X4 = [
  [0 / 16, 8 / 16, 2 / 16, 10 / 16],
  [12 / 16, 4 / 16, 14 / 16, 6 / 16],
  [3 / 16, 11 / 16, 1 / 16, 9 / 16],
  [15 / 16, 7 / 16, 13 / 16, 5 / 16],
];

// Fast deterministic 2D hash -> [0, 1]
function hash2(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

// Smooth 2D value noise
function valueNoise(x: number, y: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);

  const a = hash2(ix, iy);
  const b = hash2(ix + 1, iy);
  const c = hash2(ix, iy + 1);
  const d = hash2(ix + 1, iy + 1);

  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

// 3-octave organic cloud fBM
function fbm(x: number, y: number): number {
  let v = 0;
  let amp = 0.55;
  let freq = 1;
  for (let i = 0; i < 3; i++) {
    v += amp * valueNoise(x * freq, y * freq);
    freq *= 2.05;
    amp *= 0.48;
  }
  return v;
}

// Muted editorial palettes (RGBA) for light & dark mode
const LIGHT_PALETTE: [number, number, number, number][] = [
  [247, 249, 250, 0], // transparent (shows light page background)
  [214, 208, 196, 115], // subtle warm sand highlight
  [162, 174, 186, 145], // soft slate midtone
  [92, 106, 122, 170], // deep slate cluster
];

const DARK_PALETTE: [number, number, number, number][] = [
  [13, 15, 18, 0], // transparent (shows dark page background)
  [78, 86, 98, 95], // muted charcoal mist
  [130, 142, 158, 120], // soft cool slate
  [196, 206, 218, 145], // crisp light silver cluster
];

interface SidebarDitherProps {
  className?: string;
  direction?: "down" | "up";
}

export default function SidebarDither({
  className = "h-24",
  direction = "down",
}: SidebarDitherProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const pixelScale = 2; // 2 CSS px per retro dither pixel
    let cols = 1;
    let rows = 1;
    let imageData: ImageData;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      cols = Math.max(1, Math.ceil(rect.width / pixelScale));
      rows = Math.max(1, Math.ceil(rect.height / pixelScale));
      if (canvas.width !== cols || canvas.height !== rows) {
        canvas.width = cols;
        canvas.height = rows;
        imageData = ctx.createImageData(cols, rows);
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = motionQuery.matches;
    const onMotion = () => {
      reduced = motionQuery.matches;
    };
    motionQuery.addEventListener("change", onMotion);

    let raf = 0;
    let visible = true;
    let lastDraw = 0;
    let isDark = document.documentElement.classList.contains("dark");
    const startTime = performance.now();

    // Pointer tracking in dither-cell coordinates (smoothed for fluid momentum)
    let targetMx = -999;
    let targetMy = -999;
    let smoothMx = -999;
    let smoothMy = -999;
    let pointerActive = false;
    let pointerStrength = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (reduced) return;
      const rect = canvas.getBoundingClientRect();
      const pad = 28;
      const inside =
        e.clientX >= rect.left - pad &&
        e.clientX <= rect.right + pad &&
        e.clientY >= rect.top - pad &&
        e.clientY <= rect.bottom + pad;

      if (inside) {
        const nextX = (e.clientX - rect.left) / pixelScale;
        const nextY = (e.clientY - rect.top) / pixelScale;
        if (!pointerActive) {
          smoothMx = nextX;
          smoothMy = nextY;
        }
        targetMx = nextX;
        targetMy = nextY;
        pointerActive = true;
      } else {
        pointerActive = false;
      }
    };

    const onPointerLeaveWindow = () => {
      pointerActive = false;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerLeaveWindow, { passive: true });
    window.addEventListener("pointercancel", onPointerLeaveWindow, { passive: true });
    document.addEventListener("pointerleave", onPointerLeaveWindow);

    const draw = (now: number) => {
      // 60fps while cursor interacts, ~24fps idle to save CPU
      const minInterval = pointerStrength > 0.02 || pointerActive ? 16 : 40;
      if (!reduced && now - lastDraw < minInterval) {
        raf = requestAnimationFrame(draw);
        return;
      }
      lastDraw = now;

      if (!imageData || imageData.width !== cols || imageData.height !== rows) {
        imageData = ctx.createImageData(cols, rows);
      }

      // Smooth pointer position & strength
      const targetStrength = pointerActive ? 1 : 0;
      pointerStrength += (targetStrength - pointerStrength) * (pointerActive ? 0.18 : 0.08);
      if (pointerStrength < 0.005) pointerStrength = 0;
      if (pointerStrength > 0) {
        smoothMx += (targetMx - smoothMx) * 0.22;
        smoothMy += (targetMy - smoothMy) * 0.22;
      }

      const t = reduced ? 0 : (now - startTime) * 0.00018;
      const ripplePhase = reduced ? 0 : (now - startTime) * 0.006;
      const data = imageData.data;
      const palette = isDark ? DARK_PALETTE : LIGHT_PALETTE;
      const maxIndex = palette.length - 1;
      const cursorRadius = 30; // ~60 CSS px radius
      const cursorRadiusSq = cursorRadius * cursorRadius;

      for (let y = 0; y < rows; y++) {
        const ny = direction === "up" ? 1 - y / Math.max(rows, 1) : y / Math.max(rows, 1);
        const bayerRow = BAYER_4X4[y & 3];
        const dy = y - smoothMy;
        const dySq = dy * dy;

        for (let x = 0; x < cols; x++) {
          const nx = x * 0.032;
          const nY = y * 0.038;

          // Organic, irregular bottom boundary that drifts slowly along X
          const edgeWave =
            valueNoise(nx * 0.55 + t * 0.7, 2.3) * 0.36 +
            valueNoise(nx * 1.4 - t * 0.45, 7.1) * 0.18;
          const localDepth = 0.42 + edgeWave; // ranges roughly 0.42..0.96 of canvas height
          let verticalFade = Math.max(0, 1 - Math.pow(ny / localDepth, 1.7));

          // Interactive cursor dither halo + subtle ripple
          let cursorBoost = 0;
          let rippleOffset = 0;
          if (pointerStrength > 0 && dySq < cursorRadiusSq) {
            const dx = x - smoothMx;
            const distSq = dx * dx + dySq;
            if (distSq < cursorRadiusSq) {
              const dist = Math.sqrt(distSq);
              const falloff = 1 - dist / cursorRadius;
              const smoothFalloff = falloff * falloff * pointerStrength;
              cursorBoost = smoothFalloff * 0.55;
              rippleOffset = Math.sin(dist * 0.42 - ripplePhase) * 0.14 * smoothFalloff;
              // Allow cursor dither halo to gently appear slightly below the normal edge too
              verticalFade = Math.max(verticalFade, smoothFalloff * 0.85 * (1 - ny * 0.4));
            }
          }

          if (verticalFade <= 0.005) {
            const p = (y * cols + x) * 4;
            data[p + 3] = 0;
            continue;
          }

          // Mild domain warp for organic billowing cloud silhouettes
          const warp = valueNoise(nx * 0.7 + t * 0.8, nY * 0.7 - t * 0.4) * 0.9;
          const n = fbm(nx + warp + t * 1.1 + rippleOffset, nY + t * 0.35 + rippleOffset);

          // Shape contrast and apply organic irregular fade + cursor boost
          const baseIntensity = Math.max(0, Math.min(1, (n - 0.22) * 1.7)) * verticalFade;
          const intensity = Math.min(1, baseIntensity + cursorBoost);

          // Ordered Bayer dithering across palette stops
          const scaled = intensity * maxIndex;
          const baseIdx = Math.floor(scaled);
          const frac = scaled - baseIdx;
          const threshold = bayerRow[x & 3];
          const idx = Math.min(maxIndex, baseIdx + (frac > threshold ? 1 : 0));

          const [r, g, b, a] = palette[idx];
          const p = (y * cols + x) * 4;
          data[p] = r;
          data[p + 1] = g;
          data[p + 2] = b;
          data[p + 3] = a;
        }
      }

      ctx.putImageData(imageData, 0, 0);

      if (!reduced && visible) {
        raf = requestAnimationFrame(draw);
      }
    };

    const syncVisibility = () => {
      const next = document.visibilityState !== "hidden";
      if (next && !visible) {
        visible = true;
        if (!reduced) raf = requestAnimationFrame(draw);
      } else if (!next) {
        visible = false;
        cancelAnimationFrame(raf);
      }
    };

    const io = new IntersectionObserver((entries) => {
      const isInView = entries[entries.length - 1]?.isIntersecting ?? true;
      visible = isInView && document.visibilityState !== "hidden";
      if (visible && !reduced) {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(draw);
      } else if (!visible) {
        cancelAnimationFrame(raf);
      }
    });
    io.observe(canvas);
    document.addEventListener("visibilitychange", syncVisibility);

    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains("dark");
      lastDraw = 0;
      if (reduced) draw(performance.now());
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      themeObserver.disconnect();
      motionQuery.removeEventListener("change", onMotion);
      document.removeEventListener("visibilitychange", syncVisibility);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerMove);
      window.removeEventListener("pointerup", onPointerLeaveWindow);
      window.removeEventListener("pointercancel", onPointerLeaveWindow);
      document.removeEventListener("pointerleave", onPointerLeaveWindow);
    };
  }, [direction]);

  return (
    <div
      aria-hidden
      className={`pointer-events-none select-none overflow-hidden ${className}`}
    >
      <canvas
        ref={canvasRef}
        className="h-full w-full block"
        style={{ imageRendering: "pixelated" }}
      />
    </div>
  );
}

