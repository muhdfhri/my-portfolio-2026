import { useEffect, useState, type ComponentType } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import type { AsciiObjectProps } from "@/components/canvasui/AsciiObject";

export default function NotFoundPage() {
  const [AsciiComp, setAsciiComp] = useState<ComponentType<AsciiObjectProps> | null>(null);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    let active = true;
    import("@/components/canvasui/AsciiObject").then((mod) => {
      if (active) setAsciiComp(() => mod.default);
    });

    const sync = () => setIsDark(document.documentElement.classList.contains("dark"));
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => {
      active = false;
      observer.disconnect();
    };
  }, []);

  return (
    <main
      aria-label="Page not found"
      className="flex min-h-dvh w-full flex-col items-center justify-center bg-background px-6 py-12 text-center"
    >
      {/* Interactive 3D ASCII "404" Object */}
      <div className="relative flex h-[220px] sm:h-[280px] w-full max-w-[540px] items-center justify-center">
        {AsciiComp ? (
          <AsciiComp
            src="/404-ascii.svg"
            className="h-full w-full cursor-grab active:cursor-grabbing"
            cellSize={8}
            cellAspect={0.62}
            colored={false}
            color={isDark ? "#E2E8F0" : "#1E293B"}
            highlight="#F3680F"
            background=""
            contrast={1.55}
            edgeContrast={2.8}
            scale={3.6}
            cameraDistance={4.0}
            floatIntensity={1.4}
            rotationIntensity={1.1}
            floatSpeed={1.6}
            orbit={true}
            zoom={false}
          />
        ) : (
          <span className="font-mono text-6xl font-medium tracking-tight text-foreground/80">
            404
          </span>
        )}
      </div>

      <p className="text-[11px] uppercase tracking-wider text-muted-foreground/65 select-none">
        Drag to rotate
      </p>

      <div className="mt-6 space-y-1.5">
        <h1 className="text-[16px] sm:text-[17px] font-medium tracking-tight text-foreground">
          Page not found
        </h1>
        <p className="text-[13.5px] sm:text-[14px] text-muted-foreground">
          This route doesn't exist or has been moved.
        </p>
      </div>

      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-2 text-[14px] text-muted-foreground hover:text-foreground underline decoration-transparent hover:decoration-accent underline-offset-4 transition-[color,text-decoration-color,transform] duration-150 active:scale-[0.97]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to home</span>
      </Link>
    </main>
  );
}
