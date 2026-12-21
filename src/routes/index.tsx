import { createFileRoute, Link } from "@tanstack/react-router";
import CursorFollow from "@/components/ui/cursor-follow";
import ParticleScroll from "@/components/canvasui/ParticleScroll";
import PortfolioSidebar from "@/components/layout/portfolio-sidebar";
import FahriLLMFab from "@/components/ai/fahri-llm-fab";
import { projects, PARTICLE_SCROLL_OPTIONS } from "@/data/projects";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Muhammad Fahri - Software Engineer" },
      {
        name: "description",
        content:
          "Muhammad Fahri is a Software Engineer & Full-Stack Developer based in Medan, Indonesia with 2+ years of experience building enterprise web and mobile applications.",
      },
      { property: "og:title", content: "Muhammad Fahri - Software Engineer" },
      {
        property: "og:description",
        content:
          "Muhammad Fahri is a Software Engineer & Full-Stack Developer based in Medan, Indonesia with 2+ years of experience building enterprise web and mobile applications.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://muhammadfahri.my.id/" },
      { property: "og:image", content: "https://muhammadfahri.my.id/foto.jpg" },
      { property: "og:image:secure_url", content: "https://muhammadfahri.my.id/foto.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Muhammad Fahri - Software Engineer" },
      {
        name: "twitter:description",
        content:
          "Muhammad Fahri is a Software Engineer & Full-Stack Developer based in Medan, Indonesia with 2+ years of experience building enterprise web and mobile applications.",
      },
      { name: "twitter:image", content: "https://muhammadfahri.my.id/foto.jpg" },
    ],
  }),
});

function WorkList() {
  return (
    <section id="work" aria-label="Selected work" className="hidden lg:block min-w-0 lg:h-dvh">
      <CursorFollow>
        <ParticleScroll className="w-full lg:h-full" {...PARTICLE_SCROLL_OPTIONS}>
          <ul className="flex flex-col gap-6 p-4 pb-12">
            {projects.map((p) => (
              <li key={p.slug}>
                <Link
                  to="/work/$slug"
                  params={{ slug: p.slug }}
                  className="group flex flex-col lg:h-[calc(100dvh-2rem)]"
                  data-cursor-text="VIEW DETAIL PROJECT"
                >
                  <div className="mb-2.5 flex flex-col xs:flex-row xs:items-baseline justify-between gap-1 xs:gap-4 shrink-0">
                    <h3 className="flex items-center gap-2 text-foreground font-medium text-[15px] sm:text-base">
                      {p.title}
                      <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-normal text-muted-foreground transition-colors duration-200 group-hover:bg-accent/12 group-hover:text-accent">
                        {p.tag}
                      </span>
                    </h3>
                    <span className="text-[13px] text-muted-foreground xs:text-right">{p.meta}</span>
                  </div>
                  <div className="relative overflow-hidden bg-muted aspect-[16/10] lg:aspect-auto lg:flex-1 lg:min-h-0 w-full">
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
                        height={1200}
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
    </section>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <main className="mx-auto w-full max-w-[1080px] lg:px-0 lg:border-x border-border/70 grid grid-cols-1 lg:grid-cols-[340px_1fr] xl:grid-cols-[350px_1fr]">
        <PortfolioSidebar />
        <WorkList />
      </main>
      <FahriLLMFab />
    </div>
  );
}
