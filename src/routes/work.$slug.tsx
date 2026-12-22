import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowUpRight, X } from "lucide-react";
import SidebarDither from "@/components/ui/sidebar-dither";
import FahriLLMFab from "@/components/ai/fahri-llm-fab";

import { lazismuData } from "@/components/project/case-studies/lazismu";
import { ipomasData } from "@/components/project/case-studies/ipomas";
import { spmtData } from "@/components/project/case-studies/spmt";
import { niviaData } from "@/components/project/case-studies/nivia";
import { sinoratData } from "@/components/project/case-studies/sinorat";
import { amangData } from "@/components/project/case-studies/amang";
import { gobakkaraData } from "@/components/project/case-studies/gobakkara";
import { ecoreveData } from "@/components/project/case-studies/ecoreve";
import { simpelDbiData } from "@/components/project/case-studies/simpel-dbi";
import { defaultStudies } from "@/components/project/case-studies/default-studies";

export const Route = createFileRoute("/work/$slug")({
  component: WorkDetail,
  head: ({ params }) => {
    const slug = (params.slug || "").toLowerCase();
    const project = projectMap[slug];
    const title = project?.title || params.slug.toUpperCase();
    const desc = project?.kicker || `A case study of ${title} by Muhammad Fahri, Software Engineer & Full-Stack Developer.`;
    const fullTitle = `${project?.title || title} - Muhammad Fahri`;
    return {
      meta: [
        { title: fullTitle },
        { name: "description", content: desc },
        { property: "og:title", content: fullTitle },
        { property: "og:description", content: desc },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `https://muhammadfahri.my.id/work/${slug}` },
        { property: "og:image", content: "https://muhammadfahri.my.id/foto.jpg" },
        { property: "og:image:secure_url", content: "https://muhammadfahri.my.id/foto.jpg" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: fullTitle },
        { name: "twitter:description", content: desc },
        { name: "twitter:image", content: "https://muhammadfahri.my.id/foto.jpg" },
      ],
    };
  },
});

interface ProjectSection {
  id: string;
  label: string;
  eyebrow?: string;
  heading: string;
  content: React.ReactNode;
}

export interface ProjectMetadata {
  role?: string;
  timeline?: string;
  team?: string | string[];
  skills?: string | string[];
  link?: string;
  linkLabel?: string;
  links?: { label: string; href: string }[];
}

interface ProjectData {
  title: string;
  kicker: string;
  img: string;
  metadata?: ProjectMetadata;
  customSections?: ProjectSection[];
}

const projectMap: Record<string, ProjectData> = {
  ...defaultStudies,
  lazismu: lazismuData,
  "lazismu-sumut-donasi": lazismuData,
  simpeldbi: simpelDbiData,
  "simpel-dbi": simpelDbiData,
  ecoreve: ecoreveData,
  ipomas: ipomasData,
  spmt: spmtData,
  nivia: niviaData,
  sinorat: sinoratData,
  amang: amangData,
  gobakkara: gobakkaraData,
};

const defaultSections = [
  { id: "overview", label: "Overview" },
  { id: "solution", label: "Solution" },
  { id: "core-flows", label: "Core Flows" },
  { id: "research", label: "Research" },
  { id: "exploring-form-factors", label: "Exploring Form Factors" },
  { id: "prototyping-and-testing", label: "Prototyping and Testing" },
  { id: "design-decisions", label: "Design Decisions" },
  { id: "designing-for-hardware-constraints", label: "Designing for Hardware Constraints" },
  { id: "reflection", label: "Reflection" },
];



function useActiveSection(sectionsList: { id: string; label: string }[]) {
  const [active, setActive] = useState(sectionsList[0]?.id || "");
  useEffect(() => {
    if (sectionsList.length === 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 },
    );
    sectionsList.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [sectionsList]);
  return active;
}

function WorkSidebar({
  project,
  sectionsList,
}: {
  project: ProjectData;
  sectionsList: { id: string; label: string }[];
}) {
  const active = useActiveSection(sectionsList);
  const meta = project.metadata;

  return (
    <aside className="relative flex flex-col border-b border-border/70 lg:border-b-0 lg:border-r lg:sticky lg:top-0 lg:self-start lg:h-dvh lg:overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {/* Animated irregular retro Bayer dither cloud behind top area */}
      <SidebarDither className="absolute inset-x-0 top-0 h-36 z-0" />

      {/* Back link + Project Header */}
      <div className="relative z-10 px-6 pt-14 pb-6">
        <Link
          to="/"
          className="group hidden lg:inline-flex items-center gap-2 text-[14px] text-muted-foreground hover:text-foreground transition-colors active:scale-[0.97]"
        >
          <ArrowLeft className="h-4 w-4 transition-[transform,color] duration-150 group-hover:-translate-x-0.5 group-hover:text-accent" />
          <span>Back</span>
        </Link>
        <Link
          to="/work"
          className="group inline-flex lg:hidden items-center gap-2 text-[14px] text-muted-foreground hover:text-foreground transition-colors active:scale-[0.97]"
        >
          <ArrowLeft className="h-4 w-4 transition-[transform,color] duration-150 group-hover:-translate-x-0.5 group-hover:text-accent" />
          <span>Back</span>
        </Link>

        <p className="mt-5 text-[12px] uppercase tracking-wider text-muted-foreground">
          {project.kicker}
        </p>
        <h1 className="mt-1.5 font-sans text-2xl sm:text-3xl font-medium tracking-tight text-foreground leading-tight">
          {project.title}
        </h1>
      </div>

      {/* Metadata */}
      {meta && (
        <div className="border-t border-border/70 px-6 py-5 space-y-4 text-[13px]">
          {(meta.role || meta.timeline) && (
            <div className="grid grid-cols-2 gap-4">
              {meta.role && (
                <div>
                  <h4 className="text-[11px] uppercase tracking-wider text-muted-foreground mb-1">
                    Role
                  </h4>
                  <p className="text-foreground leading-snug">{meta.role}</p>
                </div>
              )}
              {meta.timeline && (
                <div>
                  <h4 className="text-[11px] uppercase tracking-wider text-muted-foreground mb-1">
                    Timeline
                  </h4>
                  <p className="text-foreground leading-snug tabular-nums">{meta.timeline}</p>
                </div>
              )}
            </div>
          )}

          {meta.team && (
            <div>
              <h4 className="text-[11px] uppercase tracking-wider text-muted-foreground mb-1">
                Team
              </h4>
              {Array.isArray(meta.team) ? (
                <p className="text-foreground leading-snug">{meta.team.join(", ")}</p>
              ) : (
                <p className="text-foreground leading-snug">{meta.team}</p>
              )}
            </div>
          )}

          {meta.skills && (
            <div>
              <h4 className="text-[11px] uppercase tracking-wider text-muted-foreground mb-1.5">
                Skills
              </h4>
              {Array.isArray(meta.skills) ? (
                <div className="flex flex-wrap gap-1.5">
                  {meta.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="rounded-full bg-muted px-2.5 py-0.5 text-[11px] text-foreground/80"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-foreground leading-snug">{meta.skills}</p>
              )}
            </div>
          )}
        </div>
      )}

      {/* External project links */}
      {meta?.links && meta.links.length > 0 ? (
        <div className="border-t border-border/70 divide-y divide-border/70">
          {meta.links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex w-full items-center justify-between px-6 py-3.5 text-[14px] text-foreground hover:bg-muted/50 active:bg-muted/50 transition-colors"
            >
              <span>{item.label}</span>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-accent group-active:text-accent transition-colors" />
            </a>
          ))}
        </div>
      ) : meta?.link ? (
        <div className="border-t border-border/70">
          <a
            href={meta.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex w-full items-center justify-between px-6 py-4 text-[14px] text-foreground hover:bg-muted/50 active:bg-muted/50 transition-colors"
          >
            <span>
              {meta.linkLabel ||
                (meta.link.includes("github.com") ? "View Repository" : "Visit Website")}
            </span>
            <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-accent group-active:text-accent transition-colors" />
          </a>
        </div>
      ) : null}

      {/* Section navigation (desktop) */}
      <nav aria-label="Case study sections" className="hidden lg:block border-t border-border/70 px-6 py-5">
        <h4 className="text-[11px] uppercase tracking-wider text-muted-foreground mb-3">
          Contents
        </h4>
        <ul className="space-y-1 border-l border-border/70">
          {sectionsList.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className={`-ml-px block border-l-2 py-0.5 pl-3 text-[14px] leading-snug transition-colors ${
                  active === s.id
                    ? "border-accent font-medium text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

function Section({
  id,
  heading,
  children,
}: {
  id: string;
  eyebrow?: string;
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-8 pt-10 first:pt-0">
      <h2 className="font-sans text-2xl md:text-3xl font-medium tracking-tight text-foreground leading-tight mb-5">
        {heading}
      </h2>
      <div className="space-y-5 text-foreground/85 leading-relaxed">
        {children}
      </div>
    </section>
  );
}
function WorkDetail() {
  const { slug } = Route.useParams();
  const normalizedSlug = (slug || "").toLowerCase();
  const p = projectMap[normalizedSlug] || Object.values(projectMap)[0];
  const activeSections = p.customSections || defaultSections;

  const [activeImage, setActiveImage] = useState<{ src: string; alt?: string } | null>(null);

  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target && target.tagName === "IMG" && !target.classList.contains("no-lightbox")) {
        const img = target as HTMLImageElement;
        if (img.src) {
          setActiveImage({ src: img.src, alt: img.alt || "" });
        }
      }
    };
    document.addEventListener("click", handleGlobalClick);
    return () => document.removeEventListener("click", handleGlobalClick);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveImage(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <main className="mx-auto w-full max-w-[1080px] lg:border-x border-border/70 grid grid-cols-1 lg:grid-cols-[340px_1fr] xl:grid-cols-[350px_1fr]">
        <WorkSidebar project={p} sectionsList={activeSections} />

        <article className="min-w-0 px-5 py-6 sm:px-8 sm:py-8 lg:px-10 lg:py-10 pb-24 [&_img]:cursor-zoom-in [&_img]:transition-transform [&_img:hover]:scale-[1.01]">
          {/* Hero image/video banner */}
          <div className="aspect-[16/9] overflow-hidden relative bg-muted border border-border/50">
            {p.img && p.img.includes(".mp4") ? (
              <video
                src={p.img}
                autoPlay
                loop
                muted
                playsInline
                className="h-full w-full object-cover"
              />
            ) : (
              <img src={p.img} alt={p.title} className="h-full w-full object-cover" />
            )}
          </div>

          {/* Content */}
          <div className="mt-12 space-y-4">
            {p.customSections ? (
              p.customSections.map((sec) => (
                <Section key={sec.id} id={sec.id} eyebrow={sec.eyebrow} heading={sec.heading}>
                  {sec.content}
                </Section>
              ))
            ) : (
              <>
                <Section id="overview" eyebrow="01" heading="Overview">
                  <p>
                    A concept exploring how an ambient AI companion could live at the
                    intersection of hardware and daily life — quiet, tactile, and
                    unmistakably useful.
                  </p>
                  <p>
                    The scope: define a set of form factors, map the core flows, and
                    prototype what it feels like to trust a device with the small,
                    repeating decisions of a day.
                  </p>
                </Section>

                <Section id="solution" eyebrow="02" heading="Solution">
                  <p>
                    A pocket-sized companion paired with a lightweight mobile app.
                    The device handles capture and quick responses; the app is where
                    context lives — memories, threads, and settings you actually
                    want to revisit.
                  </p>
                </Section>

                <Section id="core-flows" eyebrow="03" heading="Core Flows">
                  <p>
                    Three primary flows drove every decision: <em>ask</em>,
                    <em> capture</em>, and <em>review</em>. Every screen and every
                    gesture had to earn its place inside one of the three.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
                    {["Ask", "Capture", "Review"].map((f, i) => (
                      <div
                        key={f}
                        className="aspect-[9/16] rounded-xl overflow-hidden flex items-end p-5 font-mono-label text-foreground/80"
                        style={{
                          background:
                            i === 1
                              ? "linear-gradient(180deg, oklch(0.9 0.09 60), oklch(0.78 0.15 40))"
                              : "linear-gradient(180deg, oklch(0.96 0.02 90), oklch(0.9 0.04 80))",
                        }}
                      >
                        {f}
                      </div>
                    ))}
                  </div>
                </Section>

                <Section id="research" eyebrow="04" heading="Research">
                  <p>
                    Twelve interviews with people who already lean on voice assistants
                    for at least one daily ritual. The pattern that surfaced: users
                    don't want more features — they want fewer moments of friction.
                  </p>
                </Section>

                <Section id="exploring-form-factors" eyebrow="05" heading="Exploring Form Factors">
                  <p>
                    Pin, pendant, palm-sized puck, wrist band. Each was sketched,
                    foam-modeled, then tested against a walking commute and a
                    cooking session.
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-4">
                    {Array.from({ length: 8 }).map((_, i) => (
                      <div
                        key={i}
                        className="aspect-square rounded-lg flex items-center justify-center font-mono-label text-foreground/60"
                        style={{
                          background: `oklch(${0.92 - (i % 4) * 0.04} 0.03 ${60 + i * 8})`,
                        }}
                      >
                        0{i + 1}
                      </div>
                    ))}
                  </div>
                </Section>

                <Section id="prototyping-and-testing" eyebrow="06" heading="Prototyping and Testing">
                  <p>
                    A Figma prototype drove the on-screen flows; a paired Arduino rig
                    stood in for the physical hardware. Five rounds of usability
                    sessions cut the initial 22 screens down to 9.
                  </p>
                  <div className="rounded-2xl overflow-hidden aspect-[16/10] bg-muted mt-4">
                    <img src={p.img} alt="" className="h-full w-full object-cover" />
                  </div>
                </Section>

                <Section id="design-decisions" eyebrow="07" heading="Design Decisions">
                  <p>
                    A single accent color. One typeface for interface, one for
                    display. No modal dialogs. Every action reversible within three
                    seconds without confirmation.
                  </p>
                </Section>

                <Section id="designing-for-hardware-constraints" eyebrow="08" heading="Designing for Hardware Constraints">
                  <p>
                    Battery, thermals, and a 1.4″ display defined the envelope.
                    Density had to be earned; anything that could be pushed to the
                    app was pushed to the app.
                  </p>
                </Section>

                <Section id="reflection" eyebrow="09" heading="Reflection">
                  <p>
                    The most valuable outcome wasn't the concept itself — it was
                    the vocabulary the team built along the way. A shared way of
                    talking about ambient, tactile intelligence that shaped
                    everything after it.
                  </p>
                  <p className="italic text-muted-foreground pt-4">
                    "The best interfaces disappear — what's left is intent, met
                    without friction."
                  </p>
                </Section>
              </>
            )}
          </div>

          {/* Bottom back */}
          <div className="mt-20 pt-6 border-t border-border/70 flex items-center justify-between text-[13px] text-muted-foreground">
            <Link to="/" className="group hidden lg:inline-flex items-center gap-1.5 hover:text-foreground transition-colors">
              <ArrowLeft className="h-3.5 w-3.5 transition-[transform,color] duration-150 group-hover:-translate-x-0.5 group-hover:text-accent" />
              <span>All work</span>
            </Link>
            <Link to="/work" className="group inline-flex lg:hidden items-center gap-1.5 hover:text-foreground transition-colors">
              <ArrowLeft className="h-3.5 w-3.5 transition-[transform,color] duration-150 group-hover:-translate-x-0.5 group-hover:text-accent" />
              <span>All work</span>
            </Link>
            <span>Thanks for reading</span>
          </div>
        </article>
      </main>

      {/* Lightbox Modal */}
      {activeImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md transition-opacity duration-200 animate-in fade-in"
          onClick={() => setActiveImage(null)}
        >
          <button
            type="button"
            className="absolute top-6 right-6 z-10 text-white/70 hover:text-white bg-black/50 hover:bg-black/80 rounded-full p-2.5 transition-colors cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              setActiveImage(null);
            }}
            aria-label="Close image preview"
          >
            <X className="w-6 h-6" />
          </button>
          <div
            className="relative max-w-[95vw] max-h-[90vh] overflow-hidden rounded-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeImage.src}
              alt={activeImage.alt || "Fullscreen view"}
              className="w-full h-full max-h-[90vh] object-contain rounded-xl shadow-2xl"
            />
            {activeImage.alt && (
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-center text-xs text-white/90">
                {activeImage.alt}
              </div>
            )}
          </div>
        </div>
      )}

      <FahriLLMFab />
    </div>
  );
}
