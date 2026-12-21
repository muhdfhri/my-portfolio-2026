import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, X } from "lucide-react";
import PortfolioSidebar from "@/components/layout/portfolio-sidebar";
import ParticleScroll, { type ParticleScrollOptions } from "@/components/canvasui/ParticleScroll";
import FahriLLMFab from "@/components/ai/fahri-llm-fab";
import pksVideo from "@/assets/journey/pks.mp4";
import journeyVideo from "@/assets/video/journey.mp4";
import img1 from "@/assets/journey/journey1/img1.jpeg";
import img2 from "@/assets/journey/journey1/img2.jpeg";

export const Route = createFileRoute("/journey")({
  component: JourneyPage,
  head: () => ({
    meta: [
      { title: "Journey - Muhammad Fahri" },
      { name: "description", content: "Hackathons, site visits, deployments, and field moments by Muhammad Fahri." },
      { property: "og:title", content: "Journey - Muhammad Fahri" },
      { property: "og:description", content: "Hackathons, site visits, deployments, and field moments by Muhammad Fahri." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://muhammadfahri.my.id/journey" },
      { property: "og:image", content: "https://muhammadfahri.my.id/foto.jpg" },
      { property: "og:image:secure_url", content: "https://muhammadfahri.my.id/foto.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Journey - Muhammad Fahri" },
      { property: "twitter:description", content: "Hackathons, site visits, deployments, and field moments by Muhammad Fahri." },
      { name: "twitter:image", content: "https://muhammadfahri.my.id/foto.jpg" },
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
    id: "pks-commissioning",
    caption: "Mobile App Security Module Commissioning",
    description: "On-site installation and field testing at palm oil mill for IPOMAS — Mewah Group.",
    videoSrc: pksVideo,
    aspectClass: "aspect-[9/14]",
  },
  {
    id: "field-deployment",
    caption: "Industrial Site Visit & System Rollout",
    description: "Coordinating live deployment and verifying operational workflows directly on site.",
    imgSrc: img1,
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "engineering-reel",
    caption: "Late Nights & Technical Explorations",
    description: "Snapshots from building enterprise tools, prototypes, and field integrations.",
    videoSrc: journeyVideo,
    aspectClass: "aspect-[16/10]",
  },
  {
    id: "mill-inspection",
    caption: "On-Site Hardware & Network Verification",
    description: "Testing mobile app connectivity and checkpoint flows across factory zones.",
    imgSrc: img2,
    aspectClass: "aspect-[4/5]",
  },
  {
    id: "upcoming-1",
    caption: "Coming Soon",
    description: "Next field note & engineering milestone.",
    aspectClass: "aspect-square",
  },
  {
    id: "upcoming-2",
    caption: "Coming Soon",
    description: "Next hackathon, workshop, or deployment snapshot.",
    aspectClass: "aspect-[16/10]",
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

function MomentCard({
  item,
  onPreview,
}: {
  item: JourneyMoment;
  onPreview: (src: string, caption: string) => void;
}) {
  const hasMedia = Boolean(item.videoSrc || item.imgSrc);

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
          <video
            src={item.videoSrc}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
        ) : item.imgSrc ? (
          <img
            src={item.imgSrc}
            alt={item.caption}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="text-[11px] uppercase tracking-wider text-muted-foreground/50">
              Archive
            </span>
          </div>
        )}
      </div>

      <figcaption className="mt-2.5 space-y-0.5">
        <h2
          className={`text-[14px] font-medium leading-snug ${
            hasMedia ? "text-foreground" : "text-muted-foreground/70"
          }`}
        >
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
                {JOURNEY_MOMENTS.map((item) => (
                  <MomentCard
                    key={item.id}
                    item={item}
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
