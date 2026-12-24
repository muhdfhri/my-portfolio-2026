import React from "react";
import ipomas2Video from "@/assets/work/ipomas/ipomas2.mp4";
import ipomasVideo from "@/assets/work/ipomas/ipomas.mp4";
import mobile1Img from "@/assets/work/ipomas/mobile1.png";
import mobile2Img from "@/assets/work/ipomas/mobile2.png";
import mobileMewahVideo from "@/assets/work/ipomas/mobile-mewah.mp4";
import mobileMewahSvg from "@/assets/work/ipomas/mobile-mewah.svg";
import maintenanceVid from "@/assets/work/ipomas/maintenance-vid.mp4";
import operatorVid from "@/assets/work/ipomas/operator-vid.mp4";
import securityVid from "@/assets/work/ipomas/security-vid.mp4";
import webBasedImg from "@/assets/work/ipomas/web-based.png";
import mobileAppImg from "@/assets/work/ipomas/mobile-app.png";
import hasilImg from "@/assets/work/ipomas/hasil.jpeg";
import brandIconImg from "@/assets/work/ipomas/brand-icon.png";
import mobileProductionImg from "@/assets/work/ipomas/mobile-production.png";
import webCommandImg from "@/assets/work/ipomas/web-command.png";
import vidPatroli from "@/assets/work/ipomas/vid-patroli.mp4";

export const ipomasData = {
  title: "IPOMAS",
  kicker: "Digitalization & AI Technology for the Palm Oil Industry",
  img: ipomasVideo,
  metadata: {
    role: "Full-Stack Web & Mobile Developer",
    timeline: "May 2026 – Present",
    team: ["1 Lead Developer (me!)", "SCADA Engineers", "Plant Technicians"],
    skills: [
      "Flutter & Riverpod",
      "React & Node.js SCADA",
      "Leaflet.js",
      "PostgreSQL",
      "Docker",
      "Cloudflare Tunnel",
      "Siemens PLC (Snap7)",
      "GPS Geofenced Patrol",
      "Live CCTV & Truck Queue",
    ],
    link: "https://ipomas.premier-engineering.web.id/",
  },
  customSections: [
    {
      id: "overview",
      label: "Overview",
      eyebrow: "01",
      heading: "System Overview & Context",
      content: (
        <div className="space-y-4 text-foreground/85">
          <p>
            <strong>IPOMAS</strong> (Integrated Palm Oil Mill Automation System) is an industrial digitalization and
            automation platform engineered for 24/7 Palm Oil Mill (PKS) operations—bridging live plant-floor telemetry
            with mobile field execution across Security, Operator, and Maintenance teams.
          </p>
          <p>
            As the <strong>Full-Stack Web &amp; Mobile Developer</strong>, I built a role-based{" "}
            <strong>Flutter mobile application with Riverpod</strong> featuring GPS-based geofenced patrol tracking and
            truck queue management, paired with a <strong>React/Node.js SCADA web platform</strong>. The{" "}
            <strong>Security Module</strong> is running in live production across{" "}
            <strong>3 industrial sites</strong> (<strong>PT Kencana Inti Perkasa</strong>,{" "}
            <strong>PT Simpang Kanan Lestarindo</strong>, and <strong>Victorindo Group</strong>), logging{" "}
            <strong>1,002 verified patrol checkpoints</strong>, integrating <strong>89 live CCTV feeds</strong>, and
            recording <strong>2,504 truck queue entries</strong> in real time.
          </p>

          <div className="my-6 rounded-lg overflow-hidden border border-border/60 bg-muted/20">
            <img
              src={brandIconImg}
              alt="IPOMAS Mobile App Icon & Multi-Tenant Branding (Core Product, Mewah Group, Victorindo Group)"
              className="w-full h-auto object-cover"
            />
            <div className="bg-muted/40 px-4 py-2 text-xs text-muted-foreground">
              <p className="font-mono-label">
                Multi-Tenant Branding — Core Product, Mewah Group &amp; Victorindo Group
              </p>
            </div>
          </div>

          <h4 className="font-semibold text-foreground pt-2 text-base">
            Operational Challenges Before IPOMAS
          </h4>
          <ul className="list-disc pl-5 space-y-2 text-sm">
            <li>
              <strong>Ghost Patrols &amp; Paper Logbooks:</strong> Security rounds were logged manually without GPS
              proof, geofence validation, or tamper-proof timestamps.
            </li>
            <li>
              <strong>Manual Gate &amp; Truck Queues:</strong> Inbound fruit-bunch (TBS) truck arrivals and gate queues
              lacked real-time digital tracking across plant checkpoints.
            </li>
            <li>
              <strong>Fragmented Monitoring:</strong> Plant operators and security supervisors had no unified command
              center combining live CCTV streams, patrol positions, and PLC/HMI station telemetry.
            </li>
            <li>
              <strong>Slow Incident Handoffs:</strong> Machine faults and site incidents were relayed verbally,
              delaying maintenance response cycles.
            </li>
          </ul>
        </div>
      ),
    },
    {
      id: "goals-scope",
      label: "Goals & Scope",
      eyebrow: "02",
      heading: "Project Goals & Platform Scope",
      content: (
        <div className="space-y-5 text-foreground/85 text-sm">
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Verifiable Field Security:</strong> Enforce GPS geofence boundaries and photo-backed checkpoint
              verification across every shift patrol.
            </li>
            <li>
              <strong>Centralized SCADA &amp; Security Command Center:</strong> Unify PLC/HMI station telemetry, 89 live
              CCTV feeds, patrol maps, and truck queue logs in a single React/Node.js web interface.
            </li>
            <li>
              <strong>Multi-Tenant White-Label Scalability:</strong> Support isolated configurations, custom branding,
              and independent operational data per industrial group and site.
            </li>
            <li>
              <strong>Offline-Resilient Field Mobility:</strong> Keep mobile patrols and queue logging reliable even
              in low-signal mill and plantation zones.
            </li>
          </ul>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="rounded-lg overflow-hidden border border-border/60 bg-muted/20">
              <video autoPlay loop muted playsInline preload="metadata" className="w-full aspect-video object-cover">
                <source src={ipomas2Video} type="video/mp4" />
              </video>
              <div className="bg-muted/40 px-4 py-2.5 text-xs text-muted-foreground">
                <p className="font-mono-label">Phase 1 — Web SCADA &amp; Control Center</p>
              </div>
            </div>

            <div className="rounded-lg overflow-hidden border border-border/60 bg-muted/20">
              <video autoPlay loop muted playsInline preload="metadata" className="w-full aspect-video object-cover">
                <source src={mobileMewahVideo} type="video/mp4" />
              </video>
              <div className="bg-muted/40 px-4 py-2.5 text-xs text-muted-foreground">
                <p className="font-mono-label">Phase 2 — Role-Based Flutter Mobile App</p>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "my-role",
      label: "My Role",
      eyebrow: "03",
      heading: "My Role & Engineering Responsibilities",
      content: (
        <div className="space-y-4 text-foreground/85 text-sm">
          <p>
            Working alongside SCADA engineers and plant technicians at{" "}
            <strong>PT Premier Engineering Indonesia</strong>, I owned the end-to-end full-stack web and mobile
            engineering lifecycle:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-lg border border-border/70 bg-muted/20 p-4 space-y-2">
              <h4 className="font-medium text-foreground">Flutter Mobile App (Riverpod)</h4>
              <ul className="list-disc pl-4 space-y-1.5 text-muted-foreground text-xs sm:text-sm">
                <li>Architected role-based navigation for Security, Operator, and Maintenance users.</li>
                <li>Built live patrol maps with Leaflet.js, embedded in the Flutter app via WebView.</li>
                <li>Implemented GPS geofenced patrol maps, checkpoint validation, and truck queue intake flows.</li>
                <li>Built offline-first local caching with background sync and FCM push alerts.</li>
              </ul>
            </div>
            <div className="rounded-lg border border-border/70 bg-muted/20 p-4 space-y-2">
              <h4 className="font-medium text-foreground">React / Node.js SCADA Web</h4>
              <ul className="list-disc pl-4 space-y-1.5 text-muted-foreground text-xs sm:text-sm">
                <li>Built the Web Security Control Center with live patrol maps, shift logs, and queue monitoring.</li>
                <li>Integrated 89 live CCTV streams and real-time WebSocket telemetry pipelines.</li>
                <li>Maintained REST APIs, multi-tenant PostgreSQL schemas, and site-level white-label theming.</li>
              </ul>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "architecture",
      label: "Architecture",
      eyebrow: "04",
      heading: "System Architecture & Key Decisions",
      content: (
        <div className="space-y-5 text-foreground/85 text-sm">
          <p>
            IPOMAS combines an industrial <strong>Siemens PLC (Snap7) / HMI → Node.js → WebSocket → React</strong>{" "}
            telemetry pipeline with a <strong>Flutter + Riverpod</strong> mobile client connected via REST APIs,
            WebSockets, and Firebase Cloud Messaging (FCM).
          </p>
          <p>
            Backend microservices run behind a local reverse proxy gateway using <strong>Docker</strong> and{" "}
            <strong>PM2 Cluster Mode</strong>. <strong>Cloudflare Tunnel</strong> provides secure HTTPS and WSS access
            to the on-premise mill server without port forwarding or VPN.
          </p>

          <div className="my-4 rounded-lg overflow-hidden border border-border/60 bg-muted/20">
            <img
              src={webBasedImg}
              alt="Web SCADA Data Flow Architecture"
              className="w-full h-auto object-cover"
            />
            <div className="bg-muted/40 px-4 py-2 text-xs text-muted-foreground">
              <p className="font-mono-label">Web SCADA &amp; Telemetry Data Flow Architecture</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-lg overflow-hidden border border-border/60 bg-muted/20">
              <img
                src={mobileAppImg}
                alt="Mobile Application Architecture"
                className="w-full h-auto object-cover"
              />
              <div className="bg-muted/40 px-4 py-2 text-xs text-muted-foreground">
                <p className="font-mono-label">Flutter Mobile Client Architecture</p>
              </div>
            </div>
            <div className="rounded-lg overflow-hidden border border-border/60 bg-muted/20">
              <img
                src={mobileMewahSvg}
                alt="Mobile Mewah System Architecture"
                className="w-full h-auto object-cover"
              />
              <div className="bg-muted/40 px-4 py-2 text-xs text-muted-foreground">
                <p className="font-mono-label">End-to-End Mobile &amp; Backend Integration</p>
              </div>
            </div>
          </div>

          <h4 className="font-semibold text-foreground pt-2 text-base">
            Key Architectural Decisions (ADR)
          </h4>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Riverpod over StatefulWidget / BLoC:</strong> Compile-safe dependency injection and fine-grained
              rebuilds for live GPS coordinates, geofence radii, and shift state without UI jank.
            </li>
            <li>
              <strong>Dual Real-Time Pathways (WebSocket + FCM):</strong> WebSockets drive instant in-app map and
              telemetry updates while FCM guarantees background delivery for security incidents and work orders.
            </li>
            <li>
              <strong>Per-Site Tenant Segregation:</strong> Isolated site databases and white-label build flavors let
              multiple enterprise groups (Mewah Group, Victorindo Group) run safely on one shared core codebase.
            </li>
          </ul>
        </div>
      ),
    },
    {
      id: "modules-flows",
      label: "Modules & Flows",
      eyebrow: "05",
      heading: "Role-Based Modules & Core Flows",
      content: (
        <div className="space-y-5 text-foreground/85 text-sm">
          <div className="overflow-x-auto rounded-lg border border-border/70">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-border/70 bg-muted/40">
                <tr>
                  <th className="px-4 py-2.5 font-medium text-foreground">Role</th>
                  <th className="px-4 py-2.5 font-medium text-foreground">Core Mobile &amp; Web Flows</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                <tr>
                  <td className="px-4 py-3 font-medium text-foreground">Security (In Production)</td>
                  <td className="px-4 py-3 text-muted-foreground">
                    GPS-geofenced patrol maps, shift checkpoint verification with photo proof, inbound truck queue
                    registration &amp; gate logs, incident reporting, and live 89-camera CCTV monitoring on web.
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-foreground">Operator</td>
                  <td className="px-4 py-3 text-muted-foreground">
                    Real-time station telemetry monitoring (Sterilizer, Boiler), alarm acknowledgement, preventive
                    maintenance (PM) checklists, and fault ticket submission.
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-foreground">Maintenance</td>
                  <td className="px-4 py-3 text-muted-foreground">
                    Machine running-hours tracking, work order claiming, spare-parts logging, and before/after repair
                    documentation.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-lg overflow-hidden border border-border/60 bg-muted/20">
              <video autoPlay loop muted playsInline preload="metadata" className="w-full aspect-[9/16] object-cover">
                <source src={securityVid} type="video/mp4" />
              </video>
              <div className="bg-muted/40 px-3 py-2 text-xs text-muted-foreground">
                <p className="font-mono-label text-[10px]">Security Module Flow</p>
              </div>
            </div>
            <div className="rounded-lg overflow-hidden border border-border/60 bg-muted/20">
              <video autoPlay loop muted playsInline preload="metadata" className="w-full aspect-[9/16] object-cover">
                <source src={operatorVid} type="video/mp4" />
              </video>
              <div className="bg-muted/40 px-3 py-2 text-xs text-muted-foreground">
                <p className="font-mono-label text-[10px]">Operator Module Flow</p>
              </div>
            </div>
            <div className="rounded-lg overflow-hidden border border-border/60 bg-muted/20">
              <video autoPlay loop muted playsInline preload="metadata" className="w-full aspect-[9/16] object-cover">
                <source src={maintenanceVid} type="video/mp4" />
              </video>
              <div className="bg-muted/40 px-3 py-2 text-xs text-muted-foreground">
                <p className="font-mono-label text-[10px]">Maintenance Module Flow</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-lg overflow-hidden border border-border/60 bg-muted/20">
              <img src={mobile1Img} alt="IPOMAS Mobile Application Interface" className="w-full h-auto object-cover" />
            </div>
            <div className="rounded-lg overflow-hidden border border-border/60 bg-muted/20">
              <img src={mobile2Img} alt="IPOMAS Mobile Maintenance & Field Module" className="w-full h-auto object-cover" />
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "deployment",
      label: "Deployment",
      eyebrow: "06",
      heading: "Production Deployment Across 3 Industrial Sites",
      content: (
        <div className="space-y-4 text-foreground/85 text-sm">
          <p>
            The <strong>Security Module</strong> (Flutter mobile app + React/Node.js Web Security Control Center) was
            commissioned on site and is actively running in production across{" "}
            <strong>three (3) industrial facilities</strong> under <strong>Mewah Group</strong> and{" "}
            <strong>Victorindo Group</strong>.
          </p>

          <div className="overflow-x-auto rounded-lg border border-border/70">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-border/70 bg-muted/40">
                <tr>
                  <th className="px-4 py-2.5 font-medium text-foreground">No.</th>
                  <th className="px-4 py-2.5 font-medium text-foreground">Group</th>
                  <th className="px-4 py-2.5 font-medium text-foreground">Industrial Site</th>
                  <th className="px-4 py-2.5 font-medium text-foreground">Active Production Modules</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                <tr>
                  <td className="px-4 py-3 font-mono text-xs">1</td>
                  <td className="px-4 py-3 font-medium text-foreground">Mewah Group</td>
                  <td className="px-4 py-3 text-muted-foreground">PT Kencana Inti Perkasa (KIP)</td>
                  <td className="px-4 py-3 text-muted-foreground text-xs">
                    GPS Patrol Map, Truck Queue, Live CCTV &amp; SCADA Web
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-mono text-xs">2</td>
                  <td className="px-4 py-3 font-medium text-foreground">Mewah Group</td>
                  <td className="px-4 py-3 text-muted-foreground">PT Simpang Kanan Lestarindo (SKL)</td>
                  <td className="px-4 py-3 text-muted-foreground text-xs">
                    GPS Patrol Map, Truck Queue, Live CCTV &amp; SCADA Web
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-mono text-xs">3</td>
                  <td className="px-4 py-3 font-medium text-foreground">Victorindo Group</td>
                  <td className="px-4 py-3 text-muted-foreground">Victorindo Fumo Nusantara (VFN)</td>
                  <td className="px-4 py-3 text-muted-foreground text-xs">
                    VFN Security Mobile Patrol Map &amp; Web Security Control Center
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="my-5 rounded-lg overflow-hidden border border-border/60 bg-muted/20">
            <video autoPlay loop muted playsInline preload="metadata" className="w-full aspect-video object-cover">
              <source src={vidPatroli} type="video/mp4" />
            </video>
            <div className="bg-muted/40 px-4 py-2.5 text-xs text-muted-foreground">
              <p className="font-mono-label">
                Live Production Patrol Tracking — Real-time GPS patrol execution &amp; checkpoint verification performed by on-site security personnel
              </p>
            </div>
          </div>

          <div className="my-5 rounded-lg overflow-hidden border border-border/60 bg-muted/20">
            <img
              src={mobileProductionImg}
              alt="IPOMAS Security Module Deployed Across 3 Sites — Victorindo Group, PT Simpang Kanan Lestarindo, PT Kencana Inti Perkasa"
              className="w-full h-auto object-cover"
            />
            <div className="bg-muted/40 px-4 py-2.5 text-xs text-muted-foreground">
              <p className="font-mono-label">
                Mobile Production — GPS-Based Geofenced Patrol Maps across 3 Sites (1,002 Verified Checkpoints)
              </p>
            </div>
          </div>

          <div className="my-5 rounded-lg overflow-hidden border border-border/60 bg-muted/20">
            <img
              src={webCommandImg}
              alt="IPOMAS Web Monitoring Security Control Center — Live Patrol Map, CCTV Feeds, and Truck Queue"
              className="w-full h-auto object-cover"
            />
            <div className="bg-muted/40 px-4 py-2.5 text-xs text-muted-foreground">
              <p className="font-mono-label">
                Web Security Control Center — React/Node.js SCADA Integrating 89 Live CCTV Feeds &amp; 2,504 Truck Queue Records
              </p>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "implementation-results",
      label: "Results",
      eyebrow: "07",
      heading: "Production Metrics & Impact",
      content: (
        <div className="space-y-5 text-foreground/85 text-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-muted/40 border border-border/60 rounded-lg p-4">
              <div className="text-3xl font-bold text-primary mb-1 tabular-nums">3</div>
              <div className="text-sm font-semibold text-foreground">Industrial Sites in Production</div>
              <div className="text-xs text-muted-foreground mt-1">
                PT Kencana Inti Perkasa, PT Simpang Kanan Lestarindo &amp; Victorindo Group
              </div>
            </div>

            <div className="bg-muted/40 border border-border/60 rounded-lg p-4">
              <div className="text-3xl font-bold text-primary mb-1 tabular-nums">1,002</div>
              <div className="text-sm font-semibold text-foreground">Verified Patrol Checkpoints</div>
              <div className="text-xs text-muted-foreground mt-1">
                Logged through GPS-based geofenced patrol maps
              </div>
            </div>

            <div className="bg-muted/40 border border-border/60 rounded-lg p-4">
              <div className="text-3xl font-bold text-primary mb-1 tabular-nums">89</div>
              <div className="text-sm font-semibold text-foreground">Live CCTV Feeds</div>
              <div className="text-xs text-muted-foreground mt-1">
                Integrated into the React/Node.js SCADA web platform
              </div>
            </div>

            <div className="bg-muted/40 border border-border/60 rounded-lg p-4">
              <div className="text-3xl font-bold text-primary mb-1 tabular-nums">2,504</div>
              <div className="text-sm font-semibold text-foreground">Truck Queue Records</div>
              <div className="text-xs text-muted-foreground mt-1">
                Logged and monitored in real time across 3 industrial sites
              </div>
            </div>
          </div>

          <div className="my-5 rounded-lg overflow-hidden border border-border/60">
            <img src={hasilImg} alt="IPOMAS On-Site Production Implementation" className="w-full object-cover" />
            <div className="bg-muted/40 px-4 py-2.5 text-xs text-muted-foreground">
              <p className="font-mono-label">On-Site Commissioning &amp; Production Rollout</p>
            </div>
          </div>

          <h4 className="font-semibold text-foreground pt-2 text-base">Key Engineering Takeaways</h4>
          <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
            <li>
              <strong className="text-foreground">Industrial Hardware &amp; Live Streams:</strong> Integrating legacy
              PLC/HMI telemetry alongside 89 live CCTV feeds taught practical bandwidth, WebSocket reconnection, and
              stream-lifecycle management.
            </li>
            <li>
              <strong className="text-foreground">Offline-First Field UX:</strong> Designing GPS geofencing and sync
              queues for rural mill connectivity ensured zero lost patrol records across shift transitions.
            </li>
            <li>
              <strong className="text-foreground">Multi-Site Rollout Discipline:</strong> White-labeling one shared
              Flutter &amp; React/Node.js codebase across 3 industrial sites proved the value of strict tenant isolation
              and on-site commissioning.
            </li>
          </ul>
        </div>
      ),
    },
  ],
};
