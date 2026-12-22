import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, X } from "lucide-react";
import PortfolioSidebar from "@/components/layout/portfolio-sidebar";
import ParticleScroll, { type ParticleScrollOptions } from "@/components/canvasui/ParticleScroll";
import FahriLLMFab from "@/components/ai/fahri-llm-fab";
import img1 from "@/assets/journey/1.webp";
import img2 from "@/assets/journey/2.webp";
import vid3 from "@/assets/journey/3.mp4";
import img4_1 from "@/assets/journey/4-1.webp";
import img4_2 from "@/assets/journey/4-2.webp";
import img4_3 from "@/assets/journey/4-3.webp";
import img4 from "@/assets/journey/4.webp";

export const Route = createFileRoute("/journey")({
  component: JourneyPage,
  head: () => ({
    meta: [
      { title: "Journey - Muhammad Fahri" },
      { name: "description", content: "On-site deployments, briefings, and field testing moments by Muhammad Fahri." },
      { property: "og:title", content: "Journey - Muhammad Fahri" },
      { property: "og:description", content: "On-site deployments, briefings, and field testing moments by Muhammad Fahri." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://muhammadfahri.my.id/journey" },
      { property: "og:image", content: "https://muhammadfahri.my.id/foto.jpg" },
      { property: "og:image:secure_url", content: "https://muhammadfahri.my.id/foto.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Journey - Muhammad Fahri" },
      { property: "twitter:description", content: "On-site deployments, briefings, and field testing moments by Muhammad Fahri." },
      { property: "twitter:image", content: "https://muhammadfahri.my.id/foto.jpg" },
    ],
  }),
});

export interface JourneyMoment {
  id: string;
  caption: string;
  description: string;
  videoSrc?: string;
  imgSrc?: string;
  aspectClass: string;
}

const JOURNEY_MOMENTS: JourneyMoment[] = [
  {
    id: "briefing-gm-mewah-kip",
    caption: "Briefing with GM of Mewah Group - PT Kencana Inti Perkasa",
    description:
      "Pre-implementation briefing with Mewah Group General Manager, Mr. Ronny Wong, ahead of the Security Module rollout at PT Kencana Inti Perkasa.",
    imgSrc: img1,
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "pengujian-patrol-kip",
    caption: "Mobile App Patrol Map Testing - PT Kencana Inti Perkasa",
    description:
      "Hands-on field testing of the GPS Patrol Map mobile app with the operational team at PT Kencana Inti Perkasa.",
    videoSrc: vid3,
    aspectClass: "aspect-[9/14]",
  },
  {
    id: "implementasi-patrol-kip",
    caption: "Security Module Patrol Map Implementation - PT KIP",
    description:
      "On-site implementation and live verification of the Security Module Patrol Map at PT Kencana Inti Perkasa.",
    imgSrc: img2,
    aspectClass: "aspect-[4/5]",
  },
  {
    id: "pengujian-patrol-skl",
    caption: "Mobile App Patrol Map Testing - PT Simpang Kanan Lestarindo",
    description:
      "On-site field testing of the Patrol Map mobile application at PT Simpang Kanan Lestarindo (Mewah Group).",
    imgSrc: img4_1,
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "monitoring-security-patrol",
    caption: "Live Security Patrol Monitoring",
    description:
      "Real-time monitoring of security patrol checkpoints through the Web Monitoring Security Control Center.",
    imgSrc: img4_2,
    aspectClass: "aspect-[4/5]",
  },
  {
    id: "briefing-finalisasi-skl",
    caption: "Security Module Finalization Briefing - PT Simpang Kanan Lestarindo",
    description:
      "Finalization briefing on the Security Module rollout at PT Simpang Kanan Lestarindo with Mr. Nyuhardi (Mewah Group PT SKL Project PIC).",
    imgSrc: img4_3,
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "dokumentasi-tim",
    caption: "Documentation with My Team",
    description:
      "On-site group documentation with the team following system implementation and field testing.",
    imgSrc: img4,
    aspectClass: "aspect-[4/3]",
  },
];

const JOURNEY_PARTICLE_SCROLL: ParticleScrollOptions = {
  point: 0.84,
  band: 180,
  density: 1.5,
  size: 0.75,
  fade: 0.34,
  spread: 70,
  swirl: 16,
  gravity: 0.14,
  drift: 0.28,
  stagger: 0.82,
  settle: 0.6,
  smoothing: 0.42,
};

function LazyJourneyVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Defer video fetch briefly so lightweight WebP photos finish painting first
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldLoad(true);
          io.disconnect();
        }
      },
      { rootMargin: "120px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={shouldLoad ? src : undefined}
      autoPlay
      loop
      muted
      playsInline
      preload="none"
      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
    />
  );
}

function MomentCard({
  item,
  priority,
  onPreview,
}: {
  item: JourneyMoment;
  priority: boolean;
  onPreview: (src: string, caption: string) => void;
}) {
  return (
    <figure className="group break-inside-avoid mb-3.5">
      <div
        onClick={() => {
          if (item.imgSrc) onPreview(item.imgSrc, item.caption);
        }}
        className={`relative w-full overflow-hidden border border-border/60 bg-muted/40 ${item.aspectClass} ${
          item.imgSrc ? "cursor-zoom-in" : ""
        }`}
      >
        {item.videoSrc ? (
          <LazyJourneyVideo src={item.videoSrc} />
        ) : item.imgSrc ? (
          <img
            src={item.imgSrc}
            alt={item.caption}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
        ) : null}
      </div>

      <figcaption className="mt-2.5 space-y-0.5">
        <h2 className="text-[14px] font-medium leading-snug text-foreground">
          {item.caption}
        </h2>
        <p className="text-[12.5px] leading-relaxed text-muted-foreground">
          {item.description}
        </p>
      </figcaption>
    </figure>
  );
}

export default function JourneyPage() {
  const [preview, setPreview] = useState<{ src: string; caption: string } | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreview(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="h-dvh bg-background overflow-hidden">
      <main className="mx-auto h-full w-full max-w-[1080px] lg:border-x border-border/70 grid grid-cols-1 lg:grid-cols-[340px_1fr] xl:grid-cols-[350px_1fr]">
        <PortfolioSidebar className="hidden lg:flex" />

        <section aria-label="Journey gallery" className="min-w-0 h-dvh">
          <ParticleScroll className="h-full w-full" {...JOURNEY_PARTICLE_SCROLL}>
            <div className="p-3 sm:p-3.5 pb-16">
              {/* Mobile & tablet back link */}
              <div className="px-1 pt-2 mb-4 lg:hidden">
                <Link
                  to="/"
                  className="group inline-flex items-center gap-2 text-[14px] text-muted-foreground hover:text-foreground transition-colors active:scale-[0.97]"
                >
                  <ArrowLeft className="h-4 w-4 transition-[transform,color] duration-150 group-hover:-translate-x-0.5 group-hover:text-accent" />
                  <span>Back</span>
                </Link>
              </div>

              {/* Irregular masonry photo & video grid */}
              <div className="columns-1 sm:columns-2 gap-3">
                {JOURNEY_MOMENTS.map((item, idx) => (
                  <MomentCard
                    key={item.id}
                    item={item}
                    priority={idx < 3}
                    onPreview={(src, caption) => setPreview({ src, caption })}
                  />
                ))}
              </div>
            </div>
          </ParticleScroll>
        </section>
      </main>

      {/* Lightbox preview */}
      {preview && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md transition-opacity duration-200"
          onClick={() => setPreview(null)}
        >
          <button
            type="button"
            className="absolute top-6 right-6 z-10 rounded-full bg-black/50 p-2.5 text-white/75 hover:bg-black/80 hover:text-white transition-colors cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              setPreview(null);
            }}
            aria-label="Close image preview"
          >
            <X className="h-6 w-6" />
          </button>
          <div
            className="relative max-h-[90vh] max-w-[95vw] overflow-hidden rounded-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={preview.src}
              alt={preview.caption}
              className="max-h-[90vh] w-full object-contain rounded-xl shadow-2xl"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-center text-xs text-white/90">
              {preview.caption}
            </div>
          </div>
        </div>
      )}

      <FahriLLMFab />
    </div>
  );
}
