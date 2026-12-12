import type { ExperienceItem } from './types';

/**
 * FILE RIWAYAT PENGALAMAN & KARIR - MUHAMMAD IHSAN MALARANGENG
 */
export const experienceData: ExperienceItem[] = [
  {
    period: "NOVEMBER — DECEMBER 2026",
    role: "SEO & Web Optimization Intern",
    company: "Padinadi — Belanja Giling Management System (AERP)",
    type: "Internship · 4-Week DevSprint",
    location: "Indonesia (Remote)",
    description: "End-to-end Core Web Vitals optimization, technical SEO engineering, Nginx caching, and Express/PostgreSQL backend reliability hardening for Padinadi's AERP platform on Google Cloud Run (asia-southeast1).",
    achievements: [
      "Audited 14 staging routes (Moto G Power / Slow 4G / 4x CPU, 3x median) and profiled 6 heavy React components via CDP traces (MapArea 1,070.85 ms, FinanceDashboard 785.01 ms with 310.74 ms Long Task) to prioritize fixes by ROI.",
      "Lifted Lighthouse SEO from 50 to 100/100 and Accessibility from 82 to 100/100 (WCAG AA 5.8:1 contrast, 48px tap targets), implementing RFC robots.txt, Nginx X-Robots-Tag: noindex staging guards, 1200x630 Open Graph metadata, usePageTitle across 10 routes, and GSC/Google Trends tracking runbooks.",
      "Reduced initial JS bundle by -78.4% (369.20 KB -> 79.82 KB gzip; 1,450 KB -> 268.06 KB raw) via 35+ route React.lazy() code splitting, Rollup manualChunks, on-demand loading for jsPDF/html2canvas & Google Maps (0 KB at /login), and WebP Retina logo (-86.7%, 16.55 KB)—boosting Lighthouse Performance to 87/100 (0 ms TBT, 0.0004 CLS) with 13/13 Playwright E2E specs passing.",
      "Built lazyWithRetry + ChunkErrorBoundary for zero-blank post-deploy chunk recovery and tuned Nginx Gzip (gzip_proxied any) with a 3-tier cache hierarchy (index.html no-cache, /assets/ 1y immutable, public/ 1d).",
      "Hardened the Express 4 + PostgreSQL 15 API across 7 chaos-tested failure modes: replaced pool.on('error') crash exits with bounded queryWithRetry backoff, separated /health (200) vs /ready (503 on DB outage), implemented SIGTERM graceful shutdown draining in-flight SQL cleanly, and added fail-fast Joi boot config validation with DSN redaction.",
      "Integrated @sentry/node v11 with Git SHA release tagging and 100% PII/header/body scrubbing (30/30 Jest tests passing), plus benchmarked Cloud Run cold starts (~7.5s cold vs 123ms warm; -39.6% local boot via direct node PID 1) into a costed mitigation proposal."
    ],
    technologies: ["Technical SEO", "Core Web Vitals", "Vite Code Splitting", "Nginx Gzip & Cache", "Google Cloud Run", "Express & PostgreSQL", "Sentry v11 (PII Scrub)", "Playwright E2E", "Jest", "Joi Validation"]
  },
  {
    period: "JUNE 2024 — JUNE 2025",
    role: "Network & Security Engineering Intern",
    company: "PT Adhi Tekno Solusindo",
    type: "Internship",
    location: "Indonesia",
    description: "Maintained enterprise network security appliances, deployed SIEM log telemetry, and managed virtualized Linux server services.",
    achievements: [
      "Configured and managed Fortinet FortiGate appliances: firmware upgrades, license compliance, firewall policies, and FortiView monitoring.",
      "Deployed and integrated Wazuh SIEM on Windows Server for security event monitoring and automated endpoint threat detection.",
      "Installed and configured Zimbra Mail Server in a virtualized Linux environment with DNS MX records and mail queue optimization.",
      "Earned Google Cloud Platform completion badges through #JuaraGCP Season 9 and Season 10."
    ],
    technologies: ["Fortinet FortiGate", "Wazuh SIEM", "Zimbra Mail Server", "Linux Virtualization", "GCP", "DevSecOps"]
  },
  {
    period: "MARCH 2024",
    role: "Network Engineer (Wi-Fi & Dual-WAN Infrastructure)",
    company: "An-Nahl Islamic School",
    type: "Contract / Project",
    location: "Bogor, Indonesia",
    description: "Designed, integrated, and optimized campus-wide wireless networking infrastructure and dual-ISP automated redundancy.",
    achievements: [
      "Integrated and configured two independent ISPs on MikroTik RouterOS to establish fault-tolerant failover and load balancing.",
      "Engineered bandwidth management using MikroTik Queue Tree with PCQ to prevent network congestion during peak school hours.",
      "Developed a custom-branded captive portal login page with tiered user profiles for teachers and staff.",
      "Deployed TP-Link managed access points with VLAN isolation and Layer 7 firewall security filtering rules."
    ],
    technologies: ["MikroTik RouterOS", "Dual-ISP Failover", "Queue Tree QoS", "Captive Portal HTML", "TP-Link AP", "Firewall Mangle"]
  },
  {
    period: "2022 — 2024",
    role: "Certified MikroTik MTCNA & MTCRE Instructor",
    company: "SMKN 1 Cileungsi, SMKN 1 & 6 & 3 Balikpapan",
    type: "Professional Instructor",
    location: "Balikpapan & Cileungsi, Indonesia",
    description: "Delivered hands-on professional network engineering and certification preparation courses for hundreds of students and teachers.",
    achievements: [
      "Conducted MTCNA (Associate) and MTCRE (Routing Engineer) bootcamps covering OSPF, BGP, Tunneling, and Traffic Engineering.",
      "Constructed virtualized lab topologies using PNETLab VM to simulate complex multi-router enterprise topologies.",
      "Authored 5 comprehensive technical textbooks (Cisco CCNA/CCNP, MikroTik MTCNA/MTCRE, AWS) adopted in student training."
    ],
    technologies: ["MikroTik MTCRE", "MikroTik MTCNA", "OSPF Multi-Area", "VPN Tunneling", "PNETLab VM", "Curriculum Design"]
  },
  {
    period: "2024 — PRESENT",
    role: "Computer Engineering Student & Technology Staff",
    company: "Institut Teknologi Sepuluh Nopember (ITS)",
    type: "Academic & Campus Organization",
    location: "Surabaya, Indonesia",
    description: "Active in technical event coordination, data management, and computer engineering campus operations.",
    achievements: [
      "Rank 6 Compfest Capture The Flag (CTF) at Universitas Indonesia (2026).",
      "5th Finalist ITFEST (IT Network System Administration) at Institut Pertanian Bogor (2026).",
      "Contributed to data management & liaison coordination for Mage 11 & Mage 12 and Computer Engineering Expo at ITS."
    ],
    technologies: ["Network Administration", "Capture The Flag", "Data Management", "Public Speaking", "Team Leadership"]
  }
];
