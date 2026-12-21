import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import PortfolioSidebar from "@/components/layout/portfolio-sidebar";
import ParticleReveal from "@/components/ui/particle-reveal";
import ParticleScroll, { type ParticleScrollOptions } from "@/components/canvasui/ParticleScroll";
import FahriLLMFab from "@/components/ai/fahri-llm-fab";

const SUBTLE_TEXT_PARTICLE_SCROLL: ParticleScrollOptions = {
  point: 0.86,
  band: 160,
  density: 1.5,
  size: 0.7,
  fade: 0.28,
  spread: 55,
  swirl: 12,
  gravity: 0.12,
  drift: 0.25,
  stagger: 0.82,
  settle: 0.55,
  smoothing: 0.4,
};

export const Route = createFileRoute("/about")({
  component: About,
  head: () => ({
    meta: [
      { title: "About - Muhammad Fahri" },
      {
        name: "description",
        content:
          "Software Engineer based in Medan, Indonesia. Specialized in RESTful APIs, database optimization, and enterprise software architecture.",
      },
      { property: "og:title", content: "About - Muhammad Fahri" },
      {
        property: "og:description",
        content:
          "Software Engineer based in Medan, Indonesia. Specialized in RESTful APIs, database optimization, and enterprise software architecture.",
      },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "https://muhammadfahri.my.id/about" },
      { property: "og:image", content: "https://muhammadfahri.my.id/foto.jpg" },
      { property: "og:image:secure_url", content: "https://muhammadfahri.my.id/foto.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "About - Muhammad Fahri" },
      {
        name: "twitter:description",
        content:
          "Software Engineer based in Medan, Indonesia. Specialized in RESTful APIs, database optimization, and enterprise software architecture.",
      },
      { name: "twitter:image", content: "https://muhammadfahri.my.id/foto.jpg" },
    ],
  }),
});

const CERTIFICATIONS = [
  {
    issuer: "BNSP",
    year: "2026 – 2029",
    title: "Certified Assistant Web Developer (Software Development)",
  },
  {
    issuer: "Kemnaker RI",
    year: "2026",
    title: "Maganghub Batch 2 Certificate",
  },
  {
    issuer: "Bakrie Center Foundation",
    year: "2024 – 2025",
    title: "Campus Leaders Program Batch 8 & 9 Certificate",
  },
  {
    issuer: "Multimatics",
    year: "2024",
    title: "Python Course Certificate",
  },
];

const PRINCIPLES = [
  {
    title: "Clean Code & Reusability",
    body: "Modular, self-documenting code with clear separation of concerns.",
  },
  {
    title: "Performance Optimization",
    body: "Indexed databases (MySQL 3NF), fast queries, and server-side rendering.",
  },
  {
    title: "Enterprise Security",
    body: "Dynamic RBAC, sanitized inputs, and immutable audit trails.",
  },
];

function AboutContent() {
  return (
    <section aria-label="About Muhammad Fahri" className="min-w-0 h-dvh">
      <ParticleScroll className="h-full w-full" {...SUBTLE_TEXT_PARTICLE_SCROLL}>
        <article className="min-w-0 px-4 py-5 sm:px-6 sm:py-6 lg:px-10 lg:py-10 pb-28">
          {/* Mobile & tablet back link */}
          <div className="mb-6 lg:hidden">
            <Link
              to="/"
              className="group inline-flex items-center gap-2 text-[14px] text-muted-foreground hover:text-foreground transition-colors active:scale-[0.97]"
            >
              <ArrowLeft className="h-4 w-4 transition-[transform,color] duration-150 group-hover:-translate-x-0.5 group-hover:text-accent" />
              <span>Back</span>
            </Link>
          </div>

          <ParticleReveal className="space-y-10 max-w-[60ch]">
            {/* Intro */}
            <section className="space-y-4">
              <h1 className="font-sans text-2xl sm:text-[26px] font-normal tracking-tight text-foreground leading-[1.35]">
                Building reliable software for government and industry —{" "}
                <em className="italic text-muted-foreground">designed to hold up in production.</em>
              </h1>
              <p className="text-[14.5px] sm:text-[15px] text-muted-foreground leading-[1.75]">
                Over the past 2+ years, I've scaled a government correspondence system to{" "}
                <span className="text-foreground">10,000+ transactions</span> across 11 work units, built a real-time
                SCADA dashboard monitoring <span className="text-foreground">13 industrial stations</span>, expanded a
                manufacturing platform across <span className="text-foreground">4 factory sites</span>, and digitized a
                healthcare screening workflow with <span className="text-foreground">100+ assessments</span>.
              </p>
              <p className="text-[14.5px] sm:text-[15px] text-muted-foreground leading-[1.75]">
                I care about software that stays clear under pressure — clean architecture, fast queries, and
                interfaces people can trust every day.
              </p>
            </section>

            {/* Education */}
            <section className="space-y-4 border-t border-border/70 pt-8">
              <h2 className="text-[12px] uppercase tracking-wider text-muted-foreground">
                Education
              </h2>

              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <h3 className="text-[15px] font-medium text-foreground">
                      Potensi Utama University
                    </h3>
                    <p className="text-[13.5px] text-muted-foreground mt-0.5">
                      B.Sc. Informatics · GPA 3.92 / 4.00 · Medan
                    </p>
                  </div>
                  <span className="text-[12.5px] text-muted-foreground tabular-nums shrink-0">
                    2021 – 2025
                  </span>
                </div>

                <ul className="space-y-2.5 text-[13.5px] text-muted-foreground leading-relaxed">
                  <li>
                    <span className="text-foreground font-medium">MSIB Kampus Merdeka</span> — National internship at
                    Bakrie Center Foundation &amp; Yayasan Mentari Meraki Asa (2024–2025).
                  </li>
                  <li>
                    <span className="text-foreground font-medium">Lead Author, CLP Batch 9 Proceedings</span> —
                    Published at the Bakrie Center Foundation National Conference (2025).
                  </li>
                  <li>
                    <span className="text-foreground font-medium">SDGs Hero Awardee</span> — Recognized for mentoring
                    20 partner students at Yayasan Mentari Meraki Asa (2025).
                  </li>
                </ul>
              </div>
            </section>

            {/* Certifications */}
            <section className="space-y-3 border-t border-border/70 pt-8">
              <h2 className="text-[12px] uppercase tracking-wider text-muted-foreground">
                Certifications
              </h2>
              <ul className="divide-y divide-border/70">
                {CERTIFICATIONS.map((cert) => (
                  <li
                    key={cert.title}
                    className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 py-3 first:pt-1"
                  >
                    <span className="text-[14px] text-foreground">{cert.title}</span>
                    <span className="text-[12.5px] text-muted-foreground shrink-0 tabular-nums">
                      {cert.issuer} · {cert.year}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Principles */}
            <section className="space-y-3 border-t border-border/70 pt-8">
              <h2 className="text-[12px] uppercase tracking-wider text-muted-foreground">
                Principles
              </h2>
              <ul className="space-y-2.5 text-[13.5px] text-muted-foreground leading-relaxed">
                {PRINCIPLES.map((p) => (
                  <li key={p.title}>
                    <span className="text-foreground font-medium">{p.title}</span> — {p.body}
                  </li>
                ))}
              </ul>
            </section>
          </ParticleReveal>
        </article>
      </ParticleScroll>
    </section>
  );
}

function About() {
  return (
    <div className="h-dvh bg-background overflow-hidden">
      <main className="mx-auto h-full w-full max-w-[1080px] lg:border-x border-border/70 grid grid-cols-1 lg:grid-cols-[340px_1fr] xl:grid-cols-[350px_1fr]">
        <PortfolioSidebar className="hidden lg:flex" />
        <AboutContent />
      </main>
      <FahriLLMFab />
    </div>
  );
}
