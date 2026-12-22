import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import CursorFollow from "@/components/ui/cursor-follow";
import ParticleScroll from "@/components/canvasui/ParticleScroll";
import FahriLLMFab from "@/components/ai/fahri-llm-fab";
import { projects, PARTICLE_SCROLL_OPTIONS } from "@/data/projects";

export const Route = createFileRoute("/work/")({
  component: WorkPage,
  head: () => ({
    meta: [
      { title: "Work - Muhammad Fahri" },
      {
        name: "description",
        content: "Selected software engineering projects and case studies by Muhammad Fahri.",
      },
      { property: "og:title", content: "Work - Muhammad Fahri" },
      {
        property: "og:description",
        content: "Selected software engineering projects and case studies by Muhammad Fahri.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://muhammadfahri.my.id/work" },
      { property: "og:image", content: "https://muhammadfahri.my.id/foto.jpg" },
    ],
  }),
});

function WorkPage() {
  return (
    <div className="h-dvh bg-background overflow-hidden">
      <main className="mx-auto h-full w-full max-w-[900px] lg:border-x border-border/70">
        <CursorFollow>
          <ParticleScroll className="h-full w-full" {...PARTICLE_SCROLL_OPTIONS}>
            <div className="px-4 pt-5 pb-2 sm:px-6 sm:pt-6">
              <Link
                to="/"
                className="group inline-flex items-center gap-2 text-[14px] text-muted-foreground hover:text-foreground transition-colors active:scale-[0.97]"
              >
                <ArrowLeft className="h-4 w-4 transition-[transform,color] duration-150 group-hover:-translate-x-0.5 group-hover:text-accent group-active:-translate-x-0.5 group-active:text-accent" />
                <span>Back</span>
              </Link>
            </div>
            <ul className="flex flex-col gap-7 p-4 sm:p-6 pb-24">
              {projects.map((p) => (
                <li key={p.slug}>
                  <Link
                    to="/work/$slug"
                    params={{ slug: p.slug }}
                    className="group flex flex-col"
                    data-cursor-text="VIEW DETAIL PROJECT"
                  >
                    <div className="mb-2.5 flex flex-col xs:flex-row xs:items-baseline justify-between gap-1 xs:gap-4">
                      <h2 className="flex items-center gap-2 text-foreground font-medium text-[15px] sm:text-base">
                        {p.title}
                        <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-normal text-muted-foreground transition-colors duration-200 group-hover:bg-accent/12 group-hover:text-accent group-active:bg-accent/12 group-active:text-accent">
                          {p.tag}
                        </span>
                      </h2>
                      <span className="text-[13px] text-muted-foreground xs:text-right">{p.meta}</span>
                    </div>
                    <div className="relative overflow-hidden bg-muted aspect-[16/10] w-full">
                      {p.img.includes(".mp4") ? (
                        <video
                          src={p.img}
                          autoPlay
                          loop
                          muted
                          playsInline
                          preload="metadata"
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                        />
                      ) : (
                        <img
                          src={p.img}
                          alt={p.title}
                          width={1600}
                          height={1000}
                          loading="lazy"
                          decoding="async"
                          className="no-lightbox h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                        />
                      )}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </ParticleScroll>
        </CursorFollow>
      </main>

      <FahriLLMFab />
    </div>
  );
}

