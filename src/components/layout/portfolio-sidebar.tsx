import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import * as Tooltip from "@radix-ui/react-tooltip";
import { ChevronRight, ArrowUpRight, Moon, Sun } from "lucide-react";
import {
  SiLaravel,
  SiReact,
  SiVuedotjs,
  SiFlutter,
  SiGo,
  SiTypescript,
} from "react-icons/si";
import SidebarDither from "@/components/ui/sidebar-dither";
import fotoImg from "@/assets/common/foto.jpg";

const experience: { year: string; company: string; role: string; href?: string }[] = [
  { year: "May 2026", company: "PT Premier Engineering Indonesia", role: "Full-Stack Developer", href: "https://www.premier-engineering.co.id/" },
  { year: "Nov 2025", company: "Kanwil Ditjen Imigrasi Sumatera Utara", role: "Full-Stack Web Developer", href: "https://kanwilsumut.imigrasi.go.id/" },
  { year: "Feb 2024", company: "Yayasan Mentari Meraki Asa", role: "IT & Database" },
];

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/muhdfhri/" },
  { label: "GitHub", href: "https://github.com/muhdfhri" },
  { label: "Medium", href: "https://medium.com/@mhdfahri2003" },
  { label: "Upwork", href: "https://www.upwork.com/freelancers/~01918ce8f3637c223e?mp_source=share" },
];

const stack = [
  { label: "Laravel", color: "#FF2D20", Icon: SiLaravel },
  { label: "React", color: "#61DAFB", Icon: SiReact },
  { label: "Vue", color: "#42B883", Icon: SiVuedotjs },
  { label: "TypeScript", color: "#3178C6", Icon: SiTypescript },
  { label: "Go", color: "#00ADD8", Icon: SiGo },
  { label: "Flutter", color: "#027DFD", Icon: SiFlutter },
];

const EASE_OUT = "ease-[cubic-bezier(0.23,1,0.32,1)]";

function SidebarRow({ label, children }: { label: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  return (
    <div className="border-t border-border/70">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex w-full items-center justify-between px-6 py-4 text-left text-[15px] lg:px-5 lg:py-2.5 lg:text-[14px] text-foreground hover:bg-muted/50 transition-colors cursor-pointer"
      >
        <span>{label}</span>
        <ChevronRight
          className={`h-4 w-4 transition-[transform,color] duration-200 ${EASE_OUT} ${
            open ? "rotate-90 text-accent" : "text-muted-foreground"
          }`}
        />
      </button>
      <div
        id={panelId}
        className={`grid transition-[grid-template-rows,opacity] duration-250 ${EASE_OUT} motion-reduce:transition-none ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden" inert={!open}>
          <div className="px-6 pb-5 lg:px-5 lg:pb-3.5">{children}</div>
        </div>
      </div>
    </div>
  );
}

function SidebarLink({
  to,
  label,
  active = false,
  className = "",
}: {
  to: "/" | "/work" | "/about" | "/journey";
  label: string;
  active?: boolean;
  className?: string;
}) {
  return (
    <div className={`border-t border-border/70 ${className}`}>
      <Link
        to={to}
        className={`group flex w-full items-center justify-between px-6 py-4 text-[15px] lg:px-5 lg:py-2.5 lg:text-[14px] transition-colors ${
          active
            ? "bg-muted/40 font-medium text-foreground"
            : "text-foreground hover:bg-muted/50"
        }`}
      >
        <span className="inline-flex items-center gap-2">
          {label}
          {active && <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />}
        </span>
        <ChevronRight
          className={`h-4 w-4 transition-colors ${
            active ? "text-accent" : "text-muted-foreground group-hover:text-foreground"
          }`}
        />
      </Link>
    </div>
  );
}

function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Light mode" : "Dark mode"}
      className="flex h-7 w-7 items-center justify-center rounded-md border border-border/70 bg-muted/60 text-muted-foreground hover:border-accent/60 hover:text-accent hover:bg-muted active:border-accent/60 active:text-accent transition-[color,background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.95] cursor-pointer shrink-0"
    >
      {dark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
    </button>
  );
}

const ASCII_CHARS = "!@#$%^&*+-=_~/:;<>?01";

function AsciiScrambleText({ text, className = "" }: { text: string; className?: string }) {
  const [state, setState] = useState<{ locked: string; scrambled: string }>({
    locked: text,
    scrambled: "",
  });
  const rafRef = useRef<number>(0);

  const trigger = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    cancelAnimationFrame(rafRef.current);
    const start = performance.now();
    const duration = 360;

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const lockCount = Math.floor(progress * text.length);
      const locked = text.slice(0, lockCount);
      let scrambled = "";
      for (let i = lockCount; i < text.length; i++) {
        const ch = text[i];
        scrambled += ch === " " ? " " : ASCII_CHARS[Math.floor(Math.random() * ASCII_CHARS.length)];
      }
      setState({ locked, scrambled });
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        setState({ locked: text, scrambled: "" });
      }
    };

    rafRef.current = requestAnimationFrame(step);
  };

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  return (
    <span onMouseEnter={trigger} onClick={trigger} className={`cursor-pointer ${className}`}>
      {state.locked}
      {state.scrambled && <span className="text-accent">{state.scrambled}</span>}
    </span>
  );
}

function LocalClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(t);
  }, []);

  const fmt = (opts: Intl.DateTimeFormatOptions) =>
    now ? new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Jakarta", ...opts }).format(now) : "";

  return (
    <span className="tabular-nums min-w-[150px]" suppressHydrationWarning>
      {now
        ? `${fmt({ day: "2-digit", month: "short", year: "numeric" })} · ${fmt({
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          }).toUpperCase()}`
        : "\u00A0"}
    </span>
  );
}

export default function PortfolioSidebar({ className = "" }: { className?: string }) {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const isAbout = pathname.startsWith("/about");
  const isJourney = pathname.startsWith("/journey");
  const [activeStack, setActiveStack] = useState<string | null>(null);
  const [photoColor, setPhotoColor] = useState(false);

  // Close active tap-tooltip when tapping anywhere else on touch devices
  useEffect(() => {
    if (!activeStack) return;
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target?.closest("[data-stack-item]")) {
        setActiveStack(null);
      }
    };
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    return () => window.removeEventListener("pointerdown", onPointerDown);
  }, [activeStack]);

  return (
    <aside
      className={`relative flex min-h-dvh flex-col lg:min-h-0 lg:border-r border-border/70 lg:sticky lg:top-0 lg:self-start lg:h-dvh lg:overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${className}`}
    >
      {/* Animated irregular retro Bayer dither cloud behind top area */}
      <SidebarDither className="absolute inset-x-0 top-0 h-44 lg:h-32 z-0" />

      {/* Intro */}
      <div className="relative z-10 px-6 pt-20 pb-6 lg:px-5 lg:pt-9 lg:pb-3.5">
        {isHome ? (
          <button
            type="button"
            onClick={() => setPhotoColor((v) => !v)}
            aria-label="Toggle profile photo color"
            className="inline-block cursor-pointer focus-visible:outline-none"
          >
            <img
              src={fotoImg}
              alt="Muhammad Fahri"
              width={72}
              height={72}
              className={`no-lightbox h-[72px] w-[72px] lg:h-[52px] lg:w-[52px] object-cover ring-1 transition-[filter,box-shadow] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                photoColor
                  ? "grayscale-0 ring-accent/60"
                  : "grayscale ring-transparent hover:grayscale-0 hover:ring-accent/60 active:grayscale-0 active:ring-accent/60"
              }`}
            />
          </button>
        ) : (
          <Link to="/" className="inline-block" aria-label="Home">
            <img
              src={fotoImg}
              alt="Muhammad Fahri"
              width={72}
              height={72}
              className="no-lightbox h-[72px] w-[72px] lg:h-[52px] lg:w-[52px] object-cover grayscale ring-1 ring-transparent hover:grayscale-0 hover:ring-accent/60 active:grayscale-0 active:ring-accent/60 transition-[filter,box-shadow] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
            />
          </Link>
        )}
        <p className="mt-5 text-[15px] leading-[1.6] lg:mt-3 lg:text-[13.5px] lg:leading-[1.48] text-foreground">
          Muhammad Fahri is a software engineer based in Medan, Indonesia, with{" "}
          <em className="italic">2+ years of experience</em> building enterprise web and mobile applications for
          government and industry.
        </p>
        <p className="mt-3 text-[14px] leading-[1.6] lg:mt-1.5 lg:text-[12.5px] lg:leading-[1.48] text-muted-foreground">
          Full-stack developer focused on RESTful APIs, database optimization, and software architecture that holds up
          in production.
        </p>

        {/* Tech Stack */}
        <div className="mt-4 lg:mt-3 flex items-center justify-between gap-3">
          <span className="text-[12.5px] lg:text-[12px] text-muted-foreground shrink-0">
            Tech Stack
          </span>
          <Tooltip.Provider delayDuration={180} skipDelayDuration={300}>
            <ul className="flex flex-wrap items-center justify-end gap-2 lg:gap-1.5">
              {stack.map(({ label, color, Icon }) => {
                const isSelected = activeStack === label;
                return (
                  <li key={label} data-stack-item>
                    <Tooltip.Root
                      open={isSelected ? true : undefined}
                      onOpenChange={(open) => {
                        if (!open && isSelected) setActiveStack(null);
                      }}
                    >
                      <Tooltip.Trigger asChild>
                        <button
                          type="button"
                          aria-label={label}
                          aria-pressed={isSelected}
                          onClick={() => setActiveStack((cur) => (cur === label ? null : label))}
                          style={{ "--brand": color } as CSSProperties}
                          className={`flex h-7 w-7 items-center justify-center rounded-md cursor-pointer transition-[color,background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent ${
                            isSelected
                              ? "bg-neutral-950 dark:bg-white/15 text-[var(--brand)] -translate-y-0.5"
                              : "bg-neutral-950/50 text-white/65 dark:bg-white/10 dark:text-white/50 hover:bg-neutral-950 dark:hover:bg-white/15 hover:text-[var(--brand)] hover:-translate-y-0.5 active:bg-neutral-950 dark:active:bg-white/15 active:text-[var(--brand)]"
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" aria-hidden />
                        </button>
                      </Tooltip.Trigger>
                      <Tooltip.Portal>
                        <Tooltip.Content
                          side="top"
                          sideOffset={7}
                          className="stack-tooltip z-50 rounded-lg bg-accent px-2.5 py-1.5 text-[12px] font-medium leading-none text-white shadow-md select-none"
                        >
                          {label}
                          <Tooltip.Arrow className="fill-accent" width={10} height={5} />
                        </Tooltip.Content>
                      </Tooltip.Portal>
                    </Tooltip.Root>
                  </li>
                );
              })}
            </ul>
          </Tooltip.Provider>
        </div>
      </div>

      {/* Navigation & expandable rows */}
      <SidebarLink to="/work" label="Work" className="lg:hidden" />

      <SidebarRow label="Experience">
        <ul className="flex flex-col gap-3">
          {experience.map((e) => (
            <li key={e.company} className="grid grid-cols-[72px_1fr] gap-x-3 text-[13px] leading-[1.45]">
              <span className="text-muted-foreground tabular-nums">{e.year}</span>
              <span>
                {e.href ? (
                  <a
                    href={e.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-foreground underline decoration-transparent hover:decoration-accent underline-offset-4 transition-[text-decoration-color]"
                  >
                    {e.company}
                  </a>
                ) : (
                  <span className="text-foreground">{e.company}</span>
                )}
                <span className="block text-muted-foreground">{e.role}</span>
              </span>
            </li>
          ))}
        </ul>
      </SidebarRow>

      <SidebarLink to="/about" label="About" active={isAbout} />
      <SidebarLink to="/journey" label="Journey" active={isJourney} />

      <SidebarRow label="Connect">
        <ul className="grid grid-cols-2 gap-2">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1 text-[13px] text-foreground hover:text-accent transition-colors"
              >
                {s.label}
                <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-accent transition-colors" />
              </a>
            </li>
          ))}
        </ul>
      </SidebarRow>

      {/* Contact CTA */}
      <div className="border-t border-border/70 px-6 py-4 lg:px-5 lg:py-3 space-y-1">
        <p className="font-mono text-[18px] lg:text-[16.5px] font-medium leading-tight tracking-tight text-foreground select-none">
          <AsciiScrambleText text="Let's make something." />
        </p>
        <a
          href="mailto:hello@muhammadfahri.my.id"
          className="group inline-flex items-center gap-1 text-[12px] lg:text-[11.5px] text-muted-foreground hover:text-accent active:text-accent underline decoration-border hover:decoration-accent active:decoration-accent underline-offset-4 transition-[color,text-decoration-color]"
        >
          <span>hello@muhammadfahri.my.id</span>
          <ArrowUpRight className="h-3 w-3 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>

      {/* Bottom meta */}
      <div className="mt-auto flex items-center justify-between gap-3 border-t border-border/70 px-6 py-3.5 text-[13px] lg:px-5 lg:py-2.5 lg:text-[12.5px] text-muted-foreground">
        <LocalClock />
        <div className="flex items-center gap-2.5 lg:gap-2 shrink-0">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
            <span>Medan, ID</span>
          </span>
          <ThemeToggle />
        </div>
      </div>
    </aside>
  );
}

