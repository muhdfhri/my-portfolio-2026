import React from "react";
import lazismuCoverImg from "@/assets/work/lazismu/Lazismu.png";
import lazismuCpImg from "@/assets/work/lazismu/lazismu-cp.png";
import lazismuDonasiImg from "@/assets/work/lazismu/lazismu-donasi.png";

export const lazismuData = {
  title: "Lazismu Sumut",
  kicker: "Company Profile & Integrated ZISWAF Donation Platform",
  img: lazismuCoverImg,
  metadata: {
    role: "Full-Stack Software Engineer",
    timeline: "Nov 2026 – Dec 2026",
    team: "Solo Developer",
    skills: [
      "Laravel 13 / PHP 8.3",
      "Inertia.js v3 & React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "MySQL & PHPUnit 12",
      "DOKU Jokul Payment Gateway",
      "Google OAuth & Resend SMTP",
    ],
    link: "https://donasi.lazismusumut.com/",
    linkLabel: "Visit Donation Platform",
    links: [
      { label: "Visit Donation Platform", href: "https://donasi.lazismusumut.com/" },
      { label: "Visit Company Profile", href: "https://lazismusumut.com/" },
      { label: "View Repository", href: "https://github.com/muhdfhri/lazismu-donasi" },
    ],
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
            <strong>Lazismu Wilayah Sumatera Utara</strong> is an Islamic philanthropy and ZISWAF institution
            managing Zakat, Infaq, Shadaqah, Wakaf, and Qurban fundraising across central and regional service offices (
            <em>Kantor Pusat</em> and <em>Kantor Daerah</em>). Prior to this project, institutional branding, donor
            onboarding, campaign publishing, payment verification, Qurban savings tracking, and fund distribution
            reporting relied on fragmented manual workflows and disconnected bank transfers.
          </p>
          <p>
            To solve this end-to-end, I built <strong>two interconnected web applications</strong>: an official{" "}
            <strong>Company Profile</strong> portal to establish institutional trust and public transparency, paired
            with the <strong>Digital ZISWAF &amp; Donation Platform</strong> powering automated fundraising, payment
            settlement, donor self-service, and multi-branch backoffice governance.
          </p>

          <div className="my-6 rounded-lg overflow-hidden border border-border/60 bg-muted/20">
            <img
              src={lazismuCpImg}
              alt="Lazismu Sumatera Utara Official Company Profile Website"
              className="w-full h-auto object-cover"
            />
            <div className="bg-muted/40 px-4 py-2 text-xs text-muted-foreground flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono-label">
                Web 01 — Lazismu Sumatera Utara Official Company Profile Portal
              </p>
              <a
                href="https://lazismusumut.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline underline-offset-4 font-medium"
              >
                lazismusumut.com ↗
              </a>
            </div>
          </div>

          <div className="my-6 rounded-lg overflow-hidden border border-border/60 bg-muted/20">
            <img
              src={lazismuDonasiImg}
              alt="Lazismu Sumatera Utara Digital ZISWAF & Donation Platform"
              className="w-full h-auto object-cover"
            />
            <div className="bg-muted/40 px-4 py-2 text-xs text-muted-foreground flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono-label">
                Web 02 — Digital ZISWAF &amp; Online Donation Platform (6 Pillars, Zakat, Infaq &amp; Qurban)
              </p>
              <a
                href="https://donasi.lazismusumut.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline underline-offset-4 font-medium"
              >
                donasi.lazismusumut.com ↗
              </a>
            </div>
          </div>

          <p>The platform serves two primary user groups:</p>
          <ul className="list-disc pl-5 space-y-2 text-sm">
            <li>
              <strong>Public Donors (<em>Donatur</em>) &amp; P2P Fundraisers:</strong> Individuals looking to calculate
              zakat obligations, donate to targeted campaigns (6 Pillars, Zakat, Infaq, Qurban), track real-time payment
              invoices, save Qurban installments, and manage personal donation history.
            </li>
            <li>
              <strong>Internal Administrators &amp; Amil Staff (<em>Developer</em>, <em>Super Admin</em>, <em>Amil</em>):</strong>{" "}
              Staff responsible for managing campaigns, verifying donations, recording BAST (
              <em>Berita Acara Serah Terima</em>) fund distributions, configuring Sharia nisab/gold parameters, and
              reconciling branch-level fundraising under a single centralized DOKU merchant settlement account.
            </li>
          </ul>
        </div>
      ),
    },
    {
      id: "goals-scope",
      label: "Goals & Scope",
      eyebrow: "02",
      heading: "Project Goals & Scope Executed",
      content: (
        <div className="space-y-4 text-foreground/85">
          <ul className="list-disc pl-5 space-y-2.5 text-sm">
            <li>
              <strong>End-to-End ZISWAF Fundraising &amp; Payment Automation:</strong> Built a public donation checkout
              and invoice system integrated with DOKU Jokul (Virtual Account &amp; QRIS) alongside manual transfer
              fallback, real-time webhook verification, and on-demand payment status synchronization.
            </li>
            <li>
              <strong>Centralized Settlement with Multi-Branch Reporting:</strong> Supported a single DOKU merchant
              settlement account while preserving <code>kantor_layanan_id</code> relationships across programs, staff
              accounts, and donations for branch-scoped visibility and Excel reporting.
            </li>
            <li>
              <strong>Dynamic Role-Based Access Control (RBAC) Backoffice:</strong> Implemented configurable per-menu
              permissions (<code>hak_akses_menu</code>) across <code>developer</code>, <code>super_admin</code>,{" "}
              <code>amil</code>, and custom staff roles, plus dedicated developer tools for payment gateway configuration
              and soft-delete archive/backup management.
            </li>
            <li>
              <strong>Donor Self-Service Portal &amp; Islamic Philanthropy Tools:</strong> Delivered an authenticated
              donor dashboard featuring donation history, Qurban savings (<em>Tabungan Qurban</em>) with{" "}
              <em>mudhohi</em> management, scheduled donation reminders, P2P fundraiser referral links, and a dynamic
              Zakat calculator powered by admin-configured Sharia parameters.
            </li>
            <li>
              <strong>Production-Ready Auth &amp; Security Hardening:</strong> Provided email/password login, Google
              OAuth 2.0 via Laravel Socialite, and a server-authoritative 6-digit OTP password reset flow delivered via
              Resend SMTP.
            </li>
          </ul>
        </div>
      ),
    },
    {
      id: "architecture",
      label: "System Architecture",
      eyebrow: "03",
      heading: "System Architecture & Data Model",
      content: (
        <div className="space-y-5 text-foreground/85">
          <p>
            Architected as a monolithic full-stack <strong>Laravel 13 + Inertia.js v3 + React 19 + TypeScript</strong>{" "}
            application backed by MySQL in production/staging and SQLite <code>:memory:</code> for PHPUnit 12 automated
            testing.
          </p>

          <div className="space-y-3 text-sm">
            <h4 className="font-medium text-foreground">Routing &amp; Request Lifecycle</h4>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Public &amp; Donor Routes:</strong> Campaign browsing (<code>/</code>, <code>/program</code>,{" "}
                <code>/zakat</code>, <code>/infaq</code>, <code>/qurban</code>, <code>/kalkulator-zakat</code>),
                checkout &amp; invoice (<code>/donasi/&#123;slug&#125;</code>,{" "}
                <code>/donasi/invoice/&#123;nomor_invoice&#125;</code>), donor dashboard (<code>/dashboard/*</code>),
                and authentication (<code>/login</code>, <code>/daftar</code>, <code>/auth/google/*</code>,{" "}
                <code>/lupa-password</code>, <code>/verifikasi-otp</code>, <code>/reset-password</code>).
              </li>
              <li>
                <strong>Payment Webhooks:</strong> Dedicated endpoints (<code>/api/webhooks/payment</code>,{" "}
                <code>/api/webhooks/doku</code>, <code>/webhooks/payment/doku</code>) excluded from CSRF verification
                and secured via cryptographic HMAC-SHA256 signature validation.
              </li>
              <li>
                <strong>Backoffice &amp; Security Headers:</strong> Admin routes (<code>/admin/*</code>) protected by
                custom <code>AdminMiddleware</code>, with global <code>HandleInertiaRequests</code> and{" "}
                <code>SecurityHeadersMiddleware</code> injecting <code>X-Frame-Options</code>,{" "}
                <code>X-Content-Type-Options</code>, <code>Referrer-Policy</code>, <code>Permissions-Policy</code>, and{" "}
                <code>Strict-Transport-Security</code>.
              </li>
            </ul>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
            <div className="rounded-lg border border-border/70 bg-muted/20 p-4 space-y-1.5">
              <h5 className="font-medium text-foreground">Organization &amp; RBAC</h5>
              <p className="text-muted-foreground font-mono text-xs">
                users, kantor_layanan (pusat | daerah_pdm), hak_akses_menu
              </p>
            </div>
            <div className="rounded-lg border border-border/70 bg-muted/20 p-4 space-y-1.5">
              <h5 className="font-medium text-foreground">Campaigns &amp; Content</h5>
              <p className="text-muted-foreground font-mono text-xs">
                hero_banners, kategori_program, programs, program_bookmarks, penyaluran_dana, parameter_syariah
              </p>
            </div>
            <div className="rounded-lg border border-border/70 bg-muted/20 p-4 space-y-1.5">
              <h5 className="font-medium text-foreground">Transactions &amp; Qurban</h5>
              <p className="text-muted-foreground font-mono text-xs">
                donasi, paket_qurban, tabungan_qurban, setoran_tabungan_qurban, pengaturan_mudhohi, riwayat_qurban,
                laporan_qurban
              </p>
            </div>
            <div className="rounded-lg border border-border/70 bg-muted/20 p-4 space-y-1.5">
              <h5 className="font-medium text-foreground">Engagement &amp; SoftDeletes</h5>
              <p className="text-muted-foreground font-mono text-xs">
                kampanye_fundraise, donatur_fundraise, pengingat_donasi (+ SoftDeletes across operational tables)
              </p>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "modules-rbac",
      label: "Modules & RBAC",
      eyebrow: "04",
      heading: "Key Modules, Donor Portal & Dynamic RBAC",
      content: (
        <div className="space-y-5 text-foreground/85 text-sm">
          <div className="space-y-2.5">
            <h4 className="font-medium text-foreground text-base">Public &amp; Donor Modules</h4>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Program Pillars, Zakat, Infaq &amp; Qurban Catalog:</strong> Dynamic campaign discovery with
                hero banner carousel, urgency/headline flags, bookmarking, and category filtering.
              </li>
              <li>
                <strong>Dynamic Zakat Calculator (<code>/kalkulator-zakat</code>):</strong> Computes <em>nisab</em>{" "}
                thresholds dynamically from admin-configured gold price per gram and 85-gram nisab weight stored in{" "}
                <code>parameter_syariah</code>.
              </li>
              <li>
                <strong>Checkout &amp; Invoice:</strong> Supports live payment method switching (
                <code>ganti-metode</code>), manual proof upload, on-demand status polling (<code>cek-status</code>), and
                official receipt numbering (<code>KW/YYYY/MM/...</code>).
              </li>
              <li>
                <strong>Donor Dashboard (<code>/dashboard</code>):</strong> Donation history, cancellable pending
                invoices, Qurban savings installments &amp; <em>mudhohi</em> profiles, scheduled donation reminders, P2P
                fundraiser campaign creation, and profile/password management.
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="font-medium text-foreground text-base">Admin Backoffice &amp; 4-Tier RBAC</h4>
            <div className="overflow-x-auto rounded-lg border border-border/70">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="border-b border-border/70 bg-muted/40">
                  <tr>
                    <th className="px-4 py-2.5 font-medium text-foreground">Role</th>
                    <th className="px-4 py-2.5 font-medium text-foreground">Access Scope &amp; Governance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  <tr>
                    <td className="px-4 py-3 font-mono text-xs text-foreground">developer</td>
                    <td className="px-4 py-3 text-muted-foreground">
                      Unrestricted system access, payment gateway &amp; channel config (<code>/admin/pengaturan*</code>),
                      and SQL dump / storage ZIP / soft-delete archive recovery (<code>/admin/backup-arsip*</code>).
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-mono text-xs text-foreground">super_admin</td>
                    <td className="px-4 py-3 text-muted-foreground">
                      Full operational control across campaigns, banners, donations, BAST distributions, Sharia
                      parameters, Qurban, fundraisers, branch offices, and per-menu permission matrix (
                      <code>/admin/users/hak-akses</code>).
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-mono text-xs text-foreground">amil / custom</td>
                    <td className="px-4 py-3 text-muted-foreground">
                      Dynamically governed per menu via <code>hak_akses_menu</code>. Branch staff with{" "}
                      <code>kantor_layanan_id</code> are automatically scoped to transactions belonging to their branch.
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-mono text-xs text-foreground">donatur</td>
                    <td className="px-4 py-3 text-muted-foreground">
                      Restricted to public &amp; donor self-service routes; accessing <code>/admin/*</code> safely
                      redirects to <code>/dashboard</code>.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "technical-highlights",
      label: "Technical Highlights",
      eyebrow: "05",
      heading: "Notable Engineering Decisions",
      content: (
        <div className="space-y-4 text-foreground/85 text-sm">
          <ul className="list-disc pl-5 space-y-3">
            <li>
              <strong>Driver-Based Payment Abstraction &amp; Webhook Safety:</strong> Implemented{" "}
              <code>PaymentGatewayInterface</code> (<code>PaymentManager</code>, <code>DokuPaymentDriver</code>,{" "}
              <code>DokuWebhookController</code>) to decouple <code>doku</code> and <code>manual</code> drivers.
              Incoming DOKU webhooks undergo HMAC-SHA256 signature validation (<code>401</code> on failure), atomic{" "}
              <code>DB::transaction</code> with <code>lockForUpdate()</code> row locking, strict amount verification
              against <code>donasi.total_bayar</code> (<code>422</code> on mismatch), and idempotency checks so
              duplicate callbacks never double-count campaign totals.
            </li>
            <li>
              <strong>Server-Authoritative 6-Digit OTP Password Reset:</strong>{" "}
              <code>ForgotPasswordOtpController</code> stores hashed 6-digit OTPs in Laravel Cache with a 5-minute TTL,
              60-second resend cooldown, and 5-attempt brute-force lockout via Resend SMTP. Server-computed{" "}
              <code>remainingSeconds</code> and <code>resendCooldownSeconds</code> keep React timers accurate across
              page reloads, followed by a single-use 64-character hashed reset token.
            </li>
            <li>
              <strong>Dependency-Free Native <code>.xlsx</code> Exporter:</strong> Built <code>ExcelExporter</code>{" "}
              directly in PHP using <code>ZipArchive</code> to generate formatted OpenXML <code>.xlsx</code>{" "}
              spreadsheets with styled headers, custom column widths, and numeric alignments without heavy external
              spreadsheet packages.
            </li>
            <li>
              <strong>Centralized Soft-Delete Trash &amp; Archive Registry:</strong>{" "}
              <code>BackupArsipAdminController</code> uses a declarative <code>TRASHABLE_MODELS</code> registry for
              one-click restore, permanent force-delete with associated image cleanup, and SQL/storage archive exports.
            </li>
            <li>
              <strong>Responsive SPA Navigation &amp; Rate Limiting:</strong> Inertia v3 hover prefetching (
              <code>prefetch cacheFor=&quot;30s&quot;</code>) with a 400ms progress-bar delay eliminates flicker on fast
              navigation, while route-level throttles (<code>throttle:5,1</code>, <code>10,1</code>, <code>15,1</code>)
              protect auth, OTP, and checkout endpoints.
            </li>
          </ul>
        </div>
      ),
    },
    {
      id: "impact",
      label: "Real-World Impact",
      eyebrow: "06",
      heading: "Operational Impact",
      content: (
        <div className="space-y-4 text-foreground/85 text-sm">
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Unified Fundraising &amp; Settlement Workflow:</strong> Replaced manual cross-checking across
              disparate branch bank accounts with a single centralized DOKU settlement flow while preserving
              branch-level attribution (<code>kantor_layanan_id</code>) for reporting and reconciliation.
            </li>
            <li>
              <strong>Automated Payment Verification:</strong> Instant DOKU webhook processing with row-level locking
              and idempotency eliminated manual payment confirmation delays for Virtual Account and QRIS donations.
            </li>
            <li>
              <strong>Granular Operational Governance:</strong> Dynamic per-menu RBAC (<code>hak_akses_menu</code>) and
              branch-scoped donation views enable central administrators to onboard regional <code>amil</code> staff
              safely without exposing system-wide payment or backup controls.
            </li>
            <li>
              <strong>Data Recovery &amp; Auditability:</strong> Soft-delete archiving and built-in SQL/storage export
              significantly reduced accidental data-loss risk across campaigns, banners, categories, and BAST
              distribution reports.
            </li>
          </ul>
        </div>
      ),
    },
  ],
};

