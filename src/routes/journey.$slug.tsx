import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import CursorFollow from "@/components/ui/cursor-follow";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import pksVideo from "@/assets/journey/pks.mp4";
import img1 from "@/assets/journey/journey1/img1.jpeg";
import img2 from "@/assets/journey/journey1/img2.jpeg";

export const Route = createFileRoute("/journey/$slug")({
  component: JourneyDetail,
  head: ({ params }) => {
    const slug = (params.slug || "").toLowerCase();
    const item = journeyDataMap[slug];
    const title = item?.title || slug.toUpperCase();
    const desc = item?.kicker || `${title} - Journey detail by Muhammad Fahri, Software Engineer.`;
    const fullTitle = `${item?.title || title} - Journey | Muhammad Fahri`;
    return {
      meta: [
        { title: fullTitle },
        { name: "description", content: desc },
        { property: "og:title", content: fullTitle },
        { property: "og:description", content: desc },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `https://muhammadfahri.my.id/journey/${slug}` },
        { property: "og:image", content: "https://muhammadfahri.my.id/foto.jpg" },
      ],
    };
  },
});

interface SectionItem {
  id: string;
  label: string;
  heading: string;
  content: React.ReactNode;
}

interface JourneyMetadata {
  role?: string;
  timeline?: string;
  location?: string;
  team?: string | string[];
  skills?: string | string[];
  link?: string;
  linkLabel?: string;
}

interface JourneyDetailData {
  title: string;
  kicker: string;
  media: string;
  isVideo?: boolean;
  isVertical?: boolean;
  metadata?: JourneyMetadata;
  sections: SectionItem[];
}

const journeyDataMap: Record<string, JourneyDetailData> = {
  "pks-commissioning": {
    title: "Instalasi dan Commissioning Mobile App Security Module",
    kicker: "IPOMAS - Mewah Group",
    media: pksVideo,
    isVideo: true,
    isVertical: true,
    metadata: {
      role: "Full-Stack Developer",
      timeline: "Industrial Site Visit",
      location: "PKS Mewah Group",
      skills: ["Mobile Security", "System Commissioning", "GPS Tracking & Geofence", "Offline Mode Sync", "CCTV Integration"],
    },
    sections: [
      {
        id: "overview",
        label: "Overview",
        heading: "Security Module Overview",
        content: (
          <>
            <p>
              Pelaksanaan instalasi dan commissioning langsung di lokasi Pabrik Kelapa Sawit (PKS) Mewah Group untuk modul keamanan dan operasional aplikasi mobile Security IPOMAS.
            </p>
            <p>
              Modul ini dirancang khusus untuk memfasilitasi aktivitas operasional petugas keamanan di area PKS secara real-time, mendukung mode online maupun offline di area lapangan dengan konektivitas terbatas.
            </p>
          </>
        ),
      },
      {
        id: "dashboard",
        label: "Dashboard",
        heading: "Dashboard Security",
        content: (
          <>
            <p>
              Menampilkan ringkasan aktivitas patroli hari ini secara terpusat, meliputi jumlah checkpoint yang sudah selesai maupun yang masih pending, serta status sesi patroli yang sedang aktif di lokasi.
            </p>
            <div className="mt-6 rounded-xl overflow-hidden border border-border/40 shadow-sm">
              <img
                src={img1}
                alt="Dashboard Security & Patrol Interface"
                className="w-full h-auto object-cover"
              />
            </div>
          </>
        ),
      },
      {
        id: "patrol-map",
        label: "Patrol Map & CCTV",
        heading: "Patrol Map, Checkpoint & CCTV Feed",
        content: (
          <>
            <p>
              Peta patroli secara real-time yang menampilkan lokasi petugas security, tracking GPS presisi, serta checkpoint dengan radius geofence.
            </p>
            <p>
              Dilengkapi fitur submit checkpoint beserta foto bukti yang dapat diakses menggunakan online mode dan offline mode (auto-sync saat terhubung ke jaringan).
            </p>
            <p>
              Modul ini juga mengintegrasikan CCTV Feed (menampilkan live camera CCTV di lokasi terstrategis) dan terhubung langsung secara seamless ke platform web-based IPOMAS.
            </p>
            <div className="mt-6 rounded-xl overflow-hidden border border-border/40 shadow-sm">
              <img
                src={img2}
                alt="Queues & Patrol Map System"
                className="w-full h-auto object-cover"
              />
            </div>
          </>
        ),
      },
      {
        id: "truck-queues",
        label: "Truck Queues",
        heading: "Registrasi & Manajemen Antrean Truk",
        content: (
          <>
            <p>
              Fitur manajemen antrean truk masuk pabrik secara terstruktur yang mencatat data kendaraan seperti nomor plat, nama sopir, klasifikasi armada, hingga nomor Delivery Order (DO).
            </p>
            <p>
              Status antrean dikelola secara live bertahap mulai dari <strong>Waiting</strong>, <strong>Weigh In</strong>, <strong>Grading</strong>, hingga <strong>Complete</strong> untuk memastikan kelancaran alur logistik pabrik.
            </p>
          </>
        ),
      },
    ],
  },
};

const defaultJourneyDetail: JourneyDetailData = {
  title: "Journey Highlight",
  kicker: "Side Project & Experiment",
  media: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80",
  metadata: {
    role: "Software Engineer",
    timeline: "Journey Exploration",
    skills: ["Engineering", "Problem Solving", "Prototyping"],
  },
  sections: [
    {
      id: "overview",
      label: "Overview",
      heading: "Overview",
      content: (
        <p>
          Exploration of new technology stacks, hackathon builds, and hands-on experiments in software development and system architecture.
        </p>
      ),
    },
    {
      id: "details",
      label: "Key Details",
      heading: "Key Details & Takeaways",
      content: (
        <p>
          Hands-on prototyping, iteration under tight timelines, and delivering functional software solutions for real-world scenarios.
        </p>
      ),
    },
  ],
};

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
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );
    sectionsList.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [sectionsList]);
  return active;
}

function SideNav({ sectionsList }: { sectionsList: { id: string; label: string }[] }) {
  const active = useActiveSection(sectionsList);
  return (
    <aside className="hidden md:block md:col-span-4 lg:col-span-3">
      <div className="sticky top-24">
        <Link
          to="/journey"
          className="group font-mono text-[15px] leading-[22.5px] text-[#8A9AAB] hover:text-[#32404F] transition inline-flex items-center gap-2 mb-10"
        >
          <span aria-hidden className="no-underline">←</span>
          <span className="group-hover:underline">Back to Journey</span>
        </Link>
        <ul className="space-y-2">
          {sectionsList.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className={`block font-[Arial] text-[16px] leading-[24px] transition hover:underline hover:text-[#32404F] ${
                  active === s.id ? "font-medium text-[#32404F]" : "text-[#8A9AAB]"
                }`}
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

function Section({ id, heading, children }: { id: string; heading: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-[60px] pt-10 first:pt-0">
      <h2 className="font-display text-3xl md:text-4xl text-foreground leading-tight mb-6">
        {heading}
      </h2>
      <div className="space-y-5 text-foreground/85 leading-relaxed max-w-[65ch]">
        {children}
      </div>
    </section>
  );
}

function JourneyDetail() {
  const { slug } = Route.useParams();
  const normalizedSlug = (slug || "").toLowerCase();
  const item = journeyDataMap[normalizedSlug] || {
    ...defaultJourneyDetail,
    title: (slug || "").split("-").map((w: string) => w.charAt(0).toUpperCase() + w.slice(1)).join(" "),
  };

  const [activeImage, setActiveImage] = useState<{ src: string; alt?: string } | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <CursorFollow>
        <Header />

        <div className="mx-auto max-w-[1400px] px-6 md:px-10 pt-12 md:pt-16 pb-32 grid grid-cols-1 md:grid-cols-12 gap-10">
          <SideNav sectionsList={item.sections} />

          {/* Mobile back link */}
          <div className="md:hidden">
            <Link to="/journey" className="font-mono-label text-muted-foreground inline-flex items-center gap-2">
              <span aria-hidden>←</span> Back to Journey
            </Link>
          </div>

          <div className="col-span-1 md:col-span-8 lg:col-span-9 max-w-[65ch]">
            {/* Title block */}
            <div className="font-mono-label text-muted-foreground mb-6">
              {item.kicker.toUpperCase()}
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.05] text-foreground">
              {item.title}
            </h1>

            {/* Hero media banner */}
            <div className={`mt-10 rounded-2xl overflow-hidden relative bg-muted border border-border/40 ${
              item.isVertical ? "max-w-[420px] aspect-[9/16] mx-auto md:mx-0" : "aspect-[16/9]"
            }`}>
              {item.isVideo || item.media.includes(".mp4") ? (
                <video
                  src={item.media}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="h-full w-full object-cover"
                />
              ) : (
                <img src={item.media} alt={item.title} className="h-full w-full object-cover" />
              )}
            </div>

            {/* Metadata Section */}
            {item.metadata && (
              <div className="mt-12 pt-8 border-t border-border/60 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 font-sans">
                {item.metadata.role && (
                  <div>
                    <h4 className="font-mono-label text-muted-foreground text-xs uppercase tracking-wider mb-2">ROLE</h4>
                    <p className="text-foreground text-sm leading-relaxed">{item.metadata.role}</p>
                  </div>
                )}
                {item.metadata.timeline && (
                  <div>
                    <h4 className="font-mono-label text-muted-foreground text-xs uppercase tracking-wider mb-2">TIMELINE</h4>
                    <p className="text-foreground text-sm leading-relaxed">{item.metadata.timeline}</p>
                  </div>
                )}
                {item.metadata.location && (
                  <div>
                    <h4 className="font-mono-label text-muted-foreground text-xs uppercase tracking-wider mb-2">LOCATION</h4>
                    <p className="text-foreground text-sm leading-relaxed">{item.metadata.location}</p>
                  </div>
                )}
                {item.metadata.skills && (
                  <div>
                    <h4 className="font-mono-label text-muted-foreground text-xs uppercase tracking-wider mb-2">SKILLS</h4>
                    {Array.isArray(item.metadata.skills) ? (
                      <ul className="text-foreground text-sm leading-relaxed space-y-0.5">
                        {item.metadata.skills.map((skill, i) => (
                          <li key={i}>{skill}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-foreground text-sm leading-relaxed">{item.metadata.skills}</p>
                    )}
                  </div>
                )}
                {item.metadata.link && (
                  <div>
                    <h4 className="font-mono-label text-muted-foreground text-xs uppercase tracking-wider mb-2">LINK</h4>
                    <a
                      href={item.metadata.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group text-foreground text-sm leading-relaxed inline-flex items-center gap-1 transition-colors hover:text-muted-foreground"
                    >
                      <span className="group-hover:underline underline-offset-4 font-normal">
                        {item.metadata.linkLabel || "View Project"}
                      </span>
                      <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                )}
              </div>
            )}

            {/* Content Sections */}
            <div className="mt-16 space-y-12">
              {item.sections.map((sec) => (
                <Section key={sec.id} id={sec.id} heading={sec.heading}>
                  {sec.content}
                </Section>
              ))}
            </div>

            {/* Bottom back */}
            <div className="mt-24 pt-8 border-t border-border/60 flex items-center justify-between font-mono-label">
              <Link to="/journey" className="text-muted-foreground hover:text-foreground transition">
                ← All Journey
              </Link>
              <span className="text-muted-foreground">Muhammad Fahri Portfolio</span>
            </div>
          </div>
        </div>

        <Footer />
      </CursorFollow>
    </div>
  );
}
