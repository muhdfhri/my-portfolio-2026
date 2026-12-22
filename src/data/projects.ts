import lazismuImg from "@/assets/work/lazismu/Lazismu.png";
import IPOMASvideo from "@/assets/work/ipomas/ipomas.mp4";
import SinoratVideo from "@/assets/work/sinorat/sinorat.mp4";
import AmangImg from "@/assets/work/amang/amang.jpeg";
import gobakkaraImg from "@/assets/work/gobakkara/gobakkara.png";
import ecoreveImg from "@/assets/work/ecoreve/ecoreve.png";
import simpelDbiImg from "@/assets/work/simpel-dbi/simpel-dbi.png";
import spmtImg from "@/assets/work/spmt/spmt.png";
import niviaImg from "@/assets/work/nivia/nivia.png";
import type { ParticleScrollOptions } from "@/components/canvasui/ParticleScroll";

export interface ProjectSummary {
  slug: string;
  img: string;
  title: string;
  meta: string;
  tag: string;
}

export const projects: ProjectSummary[] = [
  { slug: "lazismu", img: lazismuImg, title: "Lazismu Sumut", meta: "Company Profile & Digital ZISWAF Platform", tag: "Platform" },
  { slug: "simpel-dbi", img: simpelDbiImg, title: "SIMPEL DBI", meta: "Immigration Village Reporting System", tag: "Web App" },
  { slug: "ecoreve", img: ecoreveImg, title: "EcoReve", meta: "Industrial Water Treatment Platform", tag: "Web App" },
  { slug: "ipomas", img: IPOMASvideo, title: "IPOMAS", meta: "Digitalization & AI Technology for the Palm Oil Industry", tag: "Platform" },
  { slug: "sinorat", img: SinoratVideo, title: "SINORAT", meta: "Government Letter Numbering & Digitalization System", tag: "Web App" },
  { slug: "amang", img: AmangImg, title: "AMANG", meta: "Web-based internship registration management platform", tag: "Web App" },
  { slug: "gobakkara", img: gobakkaraImg, title: "Gobakkara", meta: "Mobile App for Booking Rooms, Tours & Guides", tag: "Mobile App" },
  { slug: "nivia", img: niviaImg, title: "Nivia Hotel", meta: "Web Management System (CMS)", tag: "Web App" },
  { slug: "spmt", img: spmtImg, title: "SPMT", meta: "Integrated Internship Management System", tag: "Web App" },
];

export const PARTICLE_SCROLL_OPTIONS: ParticleScrollOptions = {
  point: 0.76,
  band: 220,
  density: 1.6,
  size: 0.8,
  fade: 0.42,
  spread: 95,
  swirl: 22,
  gravity: 0.18,
  drift: 0.35,
  stagger: 0.82,
  settle: 0.65,
  smoothing: 0.45,
};

