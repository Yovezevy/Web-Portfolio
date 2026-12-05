export interface AchievementItem {
  id: string;
  rank: string;
  title: string;
  organizer: string;
  year: string;
  category: 'Cybersecurity' | 'Networking' | 'Cloud';
  highlightMetric: string;
  descriptionEn: string;
  descriptionId: string;
}

export const achievementsData: AchievementItem[] = [
  {
    id: 'compfest-ctf-2026',
    rank: 'RANK 6',
    title: 'Compfest Capture The Flag (CTF) National Finalist',
    organizer: 'Universitas Indonesia (UI)',
    year: '2026',
    category: 'Cybersecurity',
    highlightMetric: 'TOP 6 NATIONAL',
    descriptionEn:
      'Placed 6th nationwide in high-pressure offensive & defensive cybersecurity challenges covering network packet forensics, Linux privilege escalation, and cryptography.',
    descriptionId:
      'Meraih peringkat ke-6 nasional dalam kompetisi keamanan siber mencakup forensik paket jaringan, eskalasi hak akses Linux, dan kriptografi.',
  },
  {
    id: 'itfest-ipb-2026',
    rank: '5TH FINALIST',
    title: 'ITFEST — IT Network System Administration',
    organizer: 'Institut Pertanian Bogor (IPB University)',
    year: '2026',
    category: 'Networking',
    highlightMetric: 'TOP 5 FINALIST',
    descriptionEn:
      'Engineered an end-to-end hardened enterprise network & Linux infrastructure under strict SLA timers, covering DNS/mail hardening, BGP/OSPF routing, and firewalling.',
    descriptionId:
      'Merancang infrastruktur jaringan & server Linux terhardening di bawah batas waktu ketat, meliputi DNS/mail server, routing dinamis, dan firewall.',
  },
  {
    id: 'netcomp-ugm-2025',
    rank: 'FINALIST',
    title: 'NETCOMP 4.0 Networking Competition',
    organizer: 'Universitas Gadjah Mada (UGM)',
    year: '2025',
    category: 'Networking',
    highlightMetric: 'NATIONAL FINALIST',
    descriptionEn:
      'Competed in multi-vendor topology design, emergency packet troubleshooting, and high-availability WAN architecture challenges against top Indonesian engineering teams.',
    descriptionId:
      'Berhasil menembus babak final nasional dalam perancangan topologi multi-vendor, troubleshooting paket darurat, dan arsitektur WAN high-availability.',
  },
  {
    id: 'juaragcp-s9-s10',
    rank: '2x TIER COMPLETION',
    title: 'Google Cloud #JuaraGCP Season 9 & Season 10',
    organizer: 'Google Cloud Indonesia',
    year: '2024 — 2025',
    category: 'Cloud',
    highlightMetric: 'SEASON 9 & 10',
    descriptionEn:
      'Completed multi-track cloud infrastructure, VPC networking, Kubernetes Engine, and cloud security hands-on skill badges across two consecutive Google Cloud seasons.',
    descriptionId:
      'Menyelesaikan rangkaian laboratorium hands-on Google Cloud mencakup VPC networking, Kubernetes Engine, dan keamanan cloud pada dua musim berturut-turut.',
  },
  {
    id: 'etime-pnj-2023',
    rank: '5TH FINALIST',
    title: 'E-Time National Networking Competition',
    organizer: 'Politeknik Negeri Jakarta (PNJ)',
    year: '2023',
    category: 'Networking',
    highlightMetric: 'TOP 5 NATIONAL',
    descriptionEn:
      'Ranked Top 5 nationally in live Cisco & MikroTik configuration sprints focusing on VLAN trunking, OSPF convergence, and wireless distribution.',
    descriptionId:
      'Menempati posisi 5 besar nasional dalam adu cepat konfigurasi langsung perangkat Cisco & MikroTik untuk VLAN, OSPF, dan distribusi wireless.',
  },
  {
    id: 'pnb-it-14-15',
    rank: '2x 4TH FINALIST',
    title: 'Politeknik Negeri Bali IT Competition #14 & #15',
    organizer: 'Politeknik Negeri Bali (PNB)',
    year: '2022 & 2023',
    category: 'Networking',
    highlightMetric: 'BACK-TO-BACK TOP 4',
    descriptionEn:
      'Consistently placed 4th Finalist in two consecutive national networking competitions, demonstrating sustained mastery in campus topology design and routing diagnostics.',
    descriptionId:
      'Konsisten meraih Finalis Ke-4 pada dua tahun berturut-turut (#14 & #15) dalam lomba jaringan komputer tingkat nasional.',
  },
];
