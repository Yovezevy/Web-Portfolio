import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export type Language = 'en' | 'id';

interface Translations {
  [key: string]: {
    en: string;
    id: string;
  };
}

export const translations: Translations = {
  // Navigation
  navOverview: { en: '01 // OVERVIEW', id: '01 // BERANDA' },
  navProjects: { en: '02 // PROJECTS', id: '02 // PROYEK' },
  navLab: { en: '03 // THE LAB', id: '03 // LAB' },
  navNotes: { en: '04 // NOTES', id: '04 // CATATAN' },
  navCv: { en: '05 // CV', id: '05 // CV' },
  navOnline: { en: 'ONLINE', id: 'AKTIF' },

  // Hero
  heroAvailBadge: {
    en: 'OPEN FOR NETWORK ENGINEERING & WEB COLLABORATION — ITS SURABAYA',
    id: 'TERBUKA UNTUK KOLABORASI NETWORK ENGINEERING & WEB — ITS SURABAYA',
  },
  heroOpenCollab: { en: '[ 00 ] - OPEN TO COLLABORATIONS', id: '[ 00 ] - TERBUKA UNTUK KOLABORASI' },
  heroSubtitle: {
    en: 'ARCHITECTING RESILIENT NETWORKS & REACTIVE WEB INTERFACES',
    id: 'MERANCANG JARINGAN TANGGUH & ANTARMUKA WEB REAKTIF',
  },
  heroSeeProjects: { en: 'SEE PROJECTS', id: 'LIHAT PROYEK' },
  heroGetInTouch: { en: 'GET IN TOUCH', id: 'HUBUNGI SAYA' },
  heroScheduleCall: { en: 'SCHEDULE CALL', id: 'JADWALKAN CALL' },
  heroScroll: { en: 'SCROLL TO DISCOVER', id: 'GULIR KE BAWAH' },
  heroStatus: { en: 'AVAILABLE FOR CONTRACT & FULL-TIME', id: 'TERSEDIA UNTUK KONTRAK & FULL-TIME' },

  // Metrics
  metricUptime: { en: 'PUBLISHED BOOKS', id: 'BUKU DITERBITKAN' },
  metricLatency: { en: 'VENDOR CERTS', id: 'SERTIFIKASI VENDOR' },
  metricSystems: { en: 'NATIONAL AWARDS', id: 'PRESTASI NASIONAL' },
  metricAudits: { en: 'STUDENTS TRAINED', id: 'PESERTA DILATIH' },

  // About
  aboutTag: { en: '01 // CORE PHILOSOPHY', id: '01 // FILOSOFI INTI' },
  aboutSubtitle: {
    en: 'Networks and web applications are two sides of the same coin: one routes the packets, the other renders the value.',
    id: 'Jaringan dan aplikasi web adalah dua sisi mata uang yang sama: satu merutekan paket, yang lain menyajikan nilainya.',
  },

  // Projects
  projTag: { en: '02 // SELECTED WORK', id: '02 // KARYA PILIHAN' },
  projTitle1: { en: 'SELECTED ARCHITECTURE', id: 'ARSITEKTUR PILIHAN' },
  projTitle2: { en: '& SYSTEMS WORK', id: '& KARYA SISTEM' },
  projDesc: {
    en: 'Production-grade infrastructures, automated VPN meshes, and high-performance web applications deployed end-to-end.',
    id: 'Infrastruktur kelas produksi, jaringan mesh VPN otomatis, dan aplikasi web performa tinggi dari hulu ke hilir.',
  },
  allProjectsBtn: { en: 'VIEW ALL PROJECTS', id: 'SEMUA PROYEK' },

  // Bookshelf
  booksTag: { en: '02B // TECHNICAL PUBLICATIONS', id: '02B // PUBLIKASI BUKU TEKNIS' },
  booksTitle1: { en: '5 PUBLISHED TEXTBOOKS', id: '5 BUKU TEKNIS TERBIT' },
  booksTitle2: { en: '772 PAGES AUTHORED', id: 'TOTAL 772 HALAMAN' },
  booksDesc: {
    en: 'Self-authored comprehensive engineering guides covering Cisco CCNP/CCNA, MikroTik MTCRE/MTCNA, and AWS Cloud Infrastructure.',
    id: 'Buku panduan engineering yang ditulis secara mandiri mencakup Cisco CCNP/CCNA, MikroTik MTCRE/MTCNA, hingga AWS Cloud.',
  },

  // The Lab
  labTag: { en: '03 // THE LAB & EXPERIMENTS', id: '03 // LAB & EKSPERIMEN' },
  labTitle1: { en: 'SYSTEMS DISSECTED', id: 'BEDAH SISTEM' },
  labTitle2: { en: 'LIVE IN THE BROWSER', id: 'LANGSUNG DI BROWSER' },
  labDesc: {
    en: 'Interactive prototypes, dual-ISP failover simulator, MikroTik/Cisco config generators, and honest component autopsies.',
    id: 'Prototipe interaktif, simulator failover dual-ISP, generator konfigurasi MikroTik/Cisco, dan bedah komponen secara terbuka.',
  },
  exploreLabBtn: { en: 'ENTER THE FULL LAB', id: 'MASUK KE LAB LENGKAP' },

  // Achievements
  achTag: { en: '03B // HALL OF FAME', id: '03B // PRESTASI NASIONAL' },
  achTitle1: { en: 'COMPETITIONS', id: 'KOMPETISI' },
  achTitle2: { en: '& HONORS', id: '& PENGHARGAAN' },
  achDesc: {
    en: 'National cybersecurity Capture The Flag (CTF), network administration finals, and Google Cloud recognition.',
    id: 'Rekam jejak kejuaraan Capture The Flag (CTF), finalis administrasi jaringan nasional, dan pencapaian Google Cloud.',
  },

  // Skills
  skillsTag: { en: '04 // TECHNICAL SPECIFICATIONS', id: '04 // SPESIFIKASI TEKNIS' },
  skillsTitle1: { en: 'ROUTING PROTOCOLS', id: 'PROTOKOL ROUTING' },
  skillsTitle2: { en: '& CODE RUNTIMES', id: '& RUNTIME KODE' },

  // Certificates
  certTag: { en: '05 // INDUSTRY CERTIFICATIONS & LICENSES', id: '05 // SERTIFIKASI & LISENSI INDUSTRI' },
  certTitle1: { en: 'VERIFIED CREDENTIALS', id: 'KREDENSIAL TERVERIFIKASI' },
  certTitle2: { en: '& ENGINEERING LICENSES', id: '& LISENSI ENGINEERING' },
  certHint: {
    en: 'CLICK ANY CERTIFICATE FOR OFFICIAL VERIFICATION',
    id: 'KLIK SERTIFIKAT UNTUK VERIFIKASI RESMI',
  },

  // Experience
  expTag: { en: '06 // TRACK RECORD', id: '06 // REKAM JEJAK KARIR' },
  expTitle1: { en: 'CAREER JOURNEY & RESPONSIBILITIES', id: 'PERJALANAN KARIR & TANGGUNG JAWAB' },
  expDesc: {
    en: 'Proven history of delivering rock-solid network uptime, secure VPN tunnels, and high-velocity web platforms.',
    id: 'Rekam jejak teruji dalam menjaga uptime jaringan enterprise, terowongan VPN aman, dan platform web berkecepatan tinggi.',
  },

  // Guestbook
  guestTag: { en: '06B // PACKET LOG', id: '06B // BUKU TAMU JARINGAN' },
  guestTitle1: { en: 'PEER PING LOG', id: 'LOG PING REKAN' },
  guestTitle2: { en: '& ENDORSEMENTS', id: '& APRESIASI' },
  guestDesc: {
    en: 'Lightweight [ICMP_ACK 200] guestbook stream for peers, fellow students, and engineering collaborators.',
    id: 'Buku tamu ringan bergaya log paket jaringan [ICMP_ACK 200] untuk rekan kuliah, kolega, dan kolaborator.',
  },

  // Contact
  contactTag: { en: '07 // ESTABLISH CONNECTION', id: '07 // BANGUN KONEKSI' },
  contactCopy: { en: 'COPY EMAIL', id: 'SALIN EMAIL' },
  contactCopied: { en: 'COPIED!', id: 'TERSALIN!' },
  contactSend: { en: 'SEND TRANSMISSION', id: 'KIRIM PESAN' },
  contactSent: { en: 'MESSAGE TRANSMITTED!', id: 'PESAN TERKIRIM!' },
};

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
  tx: (enText: string, idText: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const LANG_STORAGE_KEY = 'netdev_lang_v1';

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      return saved === 'id' ? 'id' : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const setLang = useCallback((nextLang: Language) => {
    setLangState(nextLang);
  }, []);

  const t = useCallback(
    (key: string): string => {
      return translations[key]?.[lang] ?? key;
    },
    [lang]
  );

  const tx = useCallback(
    (enText: string, idText: string): string => {
      return lang === 'id' ? idText : enText;
    },
    [lang]
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, tx }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
